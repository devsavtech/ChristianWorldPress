<?php
header('Content-Type: application/json');
ini_set('display_errors', 1);
error_reporting(E_ALL);

// Read incoming JSON
$input = json_decode(file_get_contents('php://input'), true);

if (!$input) {
    http_response_code(400);
    echo json_encode([
        'status' => 0, 
        'message' => 'Invalid payment data',
        'error_code' => 'INVALID_DATA'
    ]);
    exit;
}

$TOKEN_URL = $input['token'] ?? '';
$leadId = $input['lead_id'] ?? '';

try {
    // Validate required PayPal details
    if (!isset($input['paypal_details'])) {
        throw new Exception('PayPal transaction details missing');
    }
    
    $paypalDetails = $input['paypal_details'];
    
    // Check PayPal transaction status
    if (!isset($paypalDetails['status']) || $paypalDetails['status'] !== 'COMPLETED') {
        throw new Exception('PayPal transaction not completed. Status: ' . ($paypalDetails['status'] ?? 'Unknown'));
    }
    
    // Send to Laravel backend
    $curl = curl_init();
    curl_setopt_array($curl, array(
        // CURLOPT_URL => "https://crm.deskpickle.com/api/paypal/save",
        CURLOPT_URL => "https://crm.deskpickle.com/api/paypal/save",
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_ENCODING => "",
        CURLOPT_MAXREDIRS => 10,
        CURLOPT_TIMEOUT => 30,
        CURLOPT_HTTP_VERSION => CURL_HTTP_VERSION_1_1,
        CURLOPT_CUSTOMREQUEST => "POST",
        CURLOPT_POSTFIELDS => json_encode($input),
        CURLOPT_HTTPHEADER => array('Content-Type: application/json'),
    ));

    $response = curl_exec($curl);
    $httpCode = curl_getinfo($curl, CURLINFO_HTTP_CODE);
    $err = curl_error($curl);
    curl_close($curl);

    if ($err) {
        throw new Exception("cURL Error: " . $err);
    }
    
    if ($httpCode !== 200) {
        throw new Exception("Backend returned HTTP {$httpCode}");
    }

    $responseData = json_decode($response, true);

    if ($responseData === null && json_last_error() !== JSON_ERROR_NONE) {
        throw new Exception("Invalid JSON response from backend: " . json_last_error_msg());
    }

    // Check backend response
    $paymentStatus = $responseData['status'] ?? 0;
    $message = $responseData['message'] ?? 'Payment processed';

    if ($paymentStatus == 1 || (isset($responseData['paypal_status']) && $responseData['paypal_status'] == 'COMPLETED')) {
        // Success
        echo json_encode([
            'status' => 1,
            'message' => 'Payment successful',
            'transaction_id' => $paypalDetails['id'] ?? '',
            'paypal_status' => $paypalDetails['status'] ?? '',
            'backend_response' => $responseData
        ]);
    } else {
        // Backend processing failed
        echo json_encode([
            'status' => 0,
            'message' => 'Payment processing failed: ' . $message,
            'error_code' => 'BACKEND_FAILED',
            'backend_response' => $responseData
        ]);
    }

} catch (Exception $e) {
    // Log error for debugging
    error_log("PayPal Handler Error: " . $e->getMessage() . " | Data: " . json_encode($input));
    
    // Return error response
    http_response_code(500);
    echo json_encode([
        'status' => 0,
        'message' => $e->getMessage(),
        'error_code' => 'PROCESSING_ERROR'
    ]);
}
?>