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
        'message' => 'Invalid failure data'
    ]);
    exit;
}

try {
    // Send to Laravel backend for failed payment logging
    $curl = curl_init();
    curl_setopt_array($curl, array(
        CURLOPT_URL => "https://crm.deskpickle.com/api/paypal/save-failed",
        // CURLOPT_URL => "https://crm.deskpickle.com/api/paypal/save-failed",
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_ENCODING => "",
        CURLOPT_MAXREDIRS => 10,
        CURLOPT_TIMEOUT => 15,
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
        error_log("Failed payment logging cURL Error: " . $err);
        echo json_encode([
            'status' => 0,
            'message' => 'Failed to log payment failure'
        ]);
        exit;
    }
    
    if ($httpCode !== 200) {
        error_log("Failed payment logging HTTP Error: {$httpCode}. Response: " . substr($response, 0, 200));
        echo json_encode([
            'status' => 0,
            'message' => 'Backend error while logging failure'
        ]);
        exit;
    }

    $responseData = json_decode($response, true);

    if ($responseData === null && json_last_error() !== JSON_ERROR_NONE) {
        error_log("Failed payment logging JSON Error: " . json_last_error_msg());
        echo json_encode([
            'status' => 0,
            'message' => 'Invalid response from backend'
        ]);
        exit;
    }

    // Return the backend response
    echo json_encode($responseData);

} catch (Exception $e) {
    error_log("PayPal Failed Handler Error: " . $e->getMessage());
    echo json_encode([
        'status' => 0,
        'message' => 'Failed to process failure logging'
    ]);
}
exit;
?>