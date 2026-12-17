<?php
ob_start();
session_start();

if ($_POST['account_type'] == 'usaepay') {
    // Collect POST data
    $cardnumber = $_POST['cardnumber'];
    $exp_month = $_POST['exp_month'];
    $exp_year = $_POST['exp_year'];
    $cvv = $_POST['cvc'];
    $zipcode = $_POST['zipcode'];
    $amount = $_POST['setprice'];
    $purpose = $_POST['description'];
    $userId = $_POST['user_id'];
    $fname = $_POST['fname'];
    $lname = $_POST['lname'];
    $email = $_POST['email'];
    $address = $_POST['address'];
    $phonenumber = $_POST['phonenumber'];
    $leadId = $_POST['lead_id'];
    $TOKEN_URL = $_POST['TOKEN'];
    $currency = $_POST['currency'];
    $brand = $_POST['brand'];

    // Prepare data for API
    $data = array(
        'leadid' => $leadId,
        'currency' => $currency,
        'fname' => $fname,
        'lname' => $lname,
        'email' => $email,
        'purpose' => $purpose,
        'amount' => $amount,
        'phonenumber' => $phonenumber,
        'user_id' => $userId,
        'address' => $address,
        'cardnumber' => $cardnumber,
        'exp_month' => $exp_month,
        'exp_year' => $exp_year,
        'cvv' => $cvv,
        'zipcode' => $zipcode,
        'token_url' => $TOKEN_URL,
        'brand' => $brand,
    );

    $d = json_encode($data);

    $curl = curl_init();
    curl_setopt_array($curl, array(
        CURLOPT_URL => "https://crm.deskpickle.com/api/usaepayment",
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_ENCODING => "",
        CURLOPT_MAXREDIRS => 10,
        CURLOPT_TIMEOUT => 30,
        CURLOPT_HTTP_VERSION => CURL_HTTP_VERSION_1_1,
        CURLOPT_CUSTOMREQUEST => "POST",
        CURLOPT_POSTFIELDS => $d,
        CURLOPT_HTTPHEADER => array('Content-Type: application/json'),
    ));

    $response = curl_exec($curl);
    $err = curl_error($curl);
    curl_close($curl);

    if ($err) {
        $msg = "cURL Error: " . $err;
        $status = 0;
    } else {
        $responseData = json_decode($response);
        if ($responseData === null && json_last_error() !== JSON_ERROR_NONE) {
            $msg = "This transaction has been declined.";
            $status = 0;
            header("Location: /payment-failed.php?TOKEN=" . urlencode($TOKEN_URL) . "&invoiceNo=" . urlencode($leadId) . "&msg=" . urlencode($msg));
            exit();
        } else {
            $msg = $responseData->message ?? 'Payment Successfull';
            $status = $responseData->status ?? 1;
            header("Location: /payment-successful.php?TOKEN=" . urlencode($TOKEN_URL) . "&invoiceNo=" . urlencode($leadId));
            exit();
        }
    }

    header("Location: /thank-you/?successMsg=" . urlencode($msg) . "&status=" . $status);
    exit();
} elseif ($_POST['account_type'] == 'stripe') {
    // Collect POST data
    $token = $_POST['stripeToken'];
    $last4 = $_POST['last4'];
    $exp_month = $_POST['exp_month'];
    $exp_year = $_POST['exp_year'];
    $amount = $_POST['setprice'];
    $purpose = $_POST['description'];
    $purpose1 = $_POST['description1'];
    $purpose2 = $_POST['description2'];
    $purpose3 = $_POST['description3'];
    $userId = $_POST['user_id'];
    $fname = $_POST['fname'];
    $lname = $_POST['lname'];
    $email = $_POST['email'];
    $address = $_POST['address'];
    $phonenumber = $_POST['phonenumber'];   
    $leadId = $_POST['lead_id'];
    $TOKEN_URL = $_POST['TOKEN'];
    $currency = $_POST['currency'];
    $secret_key = $_POST['secret_key'];
    $title = $_POST['title'];
    $brand = $_POST['brand'];

    // Prepare data for API
    $data = array(
        'leadid' => $leadId,
        'currency' => $currency,
        'fname' => $fname,
        'lname' => $lname,
        'email' => $email,
        'purpose' => $purpose,
        'purpose1' => $purpose1,
        'purpose2' => $purpose2,
        'purpose3' => $purpose3,
        'amount' => $amount,
        'phonenumber' => $phonenumber,
        'user_id' => $userId,
        'address' => $address,
        'balance_amount' => $balance_amount,
        'discount_amount' => $discount_amount,
        'tax_amount' => $tax_amount,
        'package_amount' => $package_amount,
        'package_amount_1' => $package_amount_1,
        'package_amount_2' => $package_amount_2,
        'package_amount_3' => $package_amount_3,
        'zipcode' => $zipcode,
        'stripeToken' => $token,
        'last4' => $last4,
        'exp_month' => $exp_month,
        'exp_year' => $exp_year,
        'token_url' => $TOKEN_URL,
        'brand' => $brand,
        'secret_key' => $secret_key,
        'title' => $title,

    );

    $d = json_encode($data);
    
    $curl = curl_init();
    curl_setopt_array($curl, array(
        CURLOPT_URL => "https://crm.deskpickle.com/api/stripepayments",
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_ENCODING => "",
        CURLOPT_MAXREDIRS => 10,
        CURLOPT_TIMEOUT => 30,
        CURLOPT_HTTP_VERSION => CURL_HTTP_VERSION_1_1,
        CURLOPT_CUSTOMREQUEST => "POST",
        CURLOPT_POSTFIELDS => $d,
        CURLOPT_HTTPHEADER => array('Content-Type: application/json'),
    ));

    $response = curl_exec($curl);
    $err = curl_error($curl);
    $responseData = json_decode($response, true);
    // var_dump($responseData);die();
    curl_close($curl);

    if ($err) {
        $msg = "cURL Error: " . $err;
        $status = 0;
    } else {
        $responseCode = $responseData['status'] ?? null;
        // $transactionMessage = $responseData['messages']['message'][0]['description'] ?? null;
        // $transactionCode = $responseData['messages']['message'][0]['code'] ?? null;
        if ((int)$responseCode === 1) {
            $msg = "This transaction has been approved.";
            $status = 1;
            header("Location: /payment-successful.php?TOKEN=" . urlencode($TOKEN_URL) . "&invoiceNo=" . urlencode($leadId));
            exit();
        } else {
            $msg = $responseData['message'] ?? 'Payment Unsuccessful';
            $status = $responseData['status'] ?? 0;
            header("Location: /payment-failed.php?TOKEN=" . urlencode($TOKEN_URL) . "&invoiceNo=" . urlencode($leadId) . "&msg=" . urlencode($msg));
            exit();
        }
    }

    header("Location: /thank-you/?successMsg=" . urlencode($msg) . "&status=" . $status . "&invoiceNo=" . urlencode($leadId));
    exit();
} elseif ($_POST['account_type'] == 'payadvantage') {
    // Collect POST data
    $cardnumber = $_POST['cardnumber'];
    $exp_month = $_POST['exp_month'];
    $exp_year = $_POST['exp_year'];
    $cvv = $_POST['cvc'];
    $customer_code = $_POST['code'];
    $zipcode = $_POST['zipcode'];
    $amount = $_POST['setprice'];
    $purpose = $_POST['description'];
    $purpose1 = $_POST['description1']; 
    $purpose2 = $_POST['description2'];
    $purpose3 = $_POST['description3'];
    $userId = $_POST['user_id'];
    $balance_amount = $_POST['balance_amount'];
    $discount_amount = $_POST['discount_amount'];
    $tax_amount = $_POST['tax_amount'];
    $package_amount = $_POST['package_amount'];
    $package_amount_1 = $_POST['package_amount_1'];
    $package_amount_2 = $_POST['package_amount_2'];
    $package_amount_3 = $_POST['package_amount_3'];
    $fname = $_POST['fname'];
    $lname = $_POST['lname'];
    $email = $_POST['email'];
    $address = $_POST['address'];
    $phonenumber = $_POST['phonenumber'];
    $leadId = $_POST['lead_id'];
    $TOKEN_URL = $_POST['TOKEN'];
    $currency = $_POST['currency'];
    $brand = $_POST['brand'];

    // Prepare data for API
    $data = array(
        'leadid' => $leadId,
        'currency' => $currency,
        'FirstName' => $fname,
        'LastName' => $lname,
        'Email' => $email,
        //For Api reason change purpose from purpose to description only in payadvantage mode
        'description' => $purpose,
        'purpose1' => $purpose1,
        'purpose2' => $purpose2,
        'purpose3' => $purpose3,
        'amount' => $amount,
        'phonenumber' => $phonenumber,
        'user_id' => $userId,
        'address' => $address,
        'balance_amount' => $balance_amount,
        'discount_amount' => $discount_amount,
        'tax_amount' => $tax_amount,
        'package_amount' => $package_amount,
        'package_amount_1' => $package_amount_1,
        'package_amount_2' => $package_amount_2,
        'package_amount_3' => $package_amount_3,
        'cardNumber' => $cardnumber,
        'expiryMonth' => $exp_month,
        'expiryYear' => $exp_year,
        'cvn' => $cvv,
        'token_url' => $TOKEN_URL,
        'brand' => $brand,
    );

    $d = json_encode($data);

    $curl = curl_init();
    curl_setopt_array($curl, array(
        CURLOPT_URL => "https://crm.deskpickle.com/api/payadvantage",
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_ENCODING => "",
        CURLOPT_MAXREDIRS => 10,
        CURLOPT_TIMEOUT => 30,
        CURLOPT_HTTP_VERSION => CURL_HTTP_VERSION_1_1,
        CURLOPT_CUSTOMREQUEST => "POST",
        CURLOPT_POSTFIELDS => $d,
        CURLOPT_HTTPHEADER => array('Content-Type: application/json'),
    ));

    $response = curl_exec($curl);
    $err = curl_error($curl);
    $responseData = json_decode($response, true);

    echo "<pre>";
    print_r($response . "/n");
    echo "</pre>";

    echo "<pre>";
    var_dump($responseData);
    die();
    echo "</pre>";
    // exit();
    curl_close($curl);

    if ($err) {
        // var_dump("err");die();
        // Handle cURL error
        $msg = "cURL Error: " . $err;
        $status = 0;
    } else {
        $statusCode = $responseData['data']['ChargeStatus'] ?? null;
        $statusMessage = $responseData['message'] ?? 'No message provided';

        if ($statusCode === 'approved') {
            $msg = 'Payment Successfull';
            $status = 1;
            header("Location: /payment-successful.php?TOKEN=" . urlencode($TOKEN_URL) . "&invoiceNo=" . urlencode($leadId));
            exit();
        } else {
            $msg = 'Payment Unsuccessful: ' . ($responseData['data']['Payment']['FailReason'] ?? $statusCode);
            $status = 0;
            header("Location: /payment-failed.php?TOKEN=" . urlencode($TOKEN_URL) . "&invoiceNo=" . urlencode($leadId) . "&msg=" . urlencode($msg));
            exit();
        }
    }
    if ($status) {
        header("Location: /thank-you/?successMsg=" . urlencode($msg) . "&status=" . $status);
    } else {
        header("Location: /error-page/?errorMsg=" . urlencode($msg));
    }

    exit();
} elseif ($_POST['account_type'] == 'square') {
    // Collect POST data
    $nonce = $_POST['card-nonce'];
    $amount = $_POST['setprice'];
    $purpose = $_POST['description'];
    $purpose1 = $_POST['description1'] ?? '';
    $purpose2 = $_POST['description2'] ?? '';
    $purpose3 = $_POST['description3'] ?? '';
    $userId = $_POST['user_id'];
    $balance_amount = $_POST['balance_amount'] ?? '';
    $discount_amount = $_POST['discount_amount'] ?? '';
    $tax_amount = $_POST['tax_amount'] ?? '';
    $package_amount = $_POST['package_amount'] ?? '';
    $package_amount_1 = $_POST['package_amount_1'] ?? '';
    $package_amount_2 = $_POST['package_amount_2'] ?? '';
    $package_amount_3 = $_POST['package_amount_3'] ?? '';
    $fname = $_POST['fname'];
    $lname = $_POST['lname'];
    $email = $_POST['email'];
    $address = $_POST['address'];
    $phonenumber = $_POST['phonenumber'];
    $leadId = $_POST['lead_id'];
    $TOKEN_URL = $_POST['TOKEN'];
    $currency = $_POST['currency'];
    $brand = $_POST['brand'];
    $zipcode = $_POST['zipcode'] ?? '';
    $publishable_key = $_POST['publishable_key'];
    $secret_key = $_POST['secret_key'];
    $title = $_POST['title'];
    // var_dump($nonce);die();
    // Prepare data for API
    $data = array(
        'nonce' => $nonce,
        'leadid' => $leadId,
        'currency' => $currency,
        'fname' => $fname,
        'lname' => $lname,
        'email' => $email,
        'purpose' => $purpose,
        'purpose1' => $purpose1,
        'purpose2' => $purpose2,
        'purpose3' => $purpose3,
        'amount' => $amount,
        'phonenumber' => $phonenumber,
        'user_id' => $userId,
        'address' => $address,
        'balance_amount' => $balance_amount,
        'discount_amount' => $discount_amount,
        'tax_amount' => $tax_amount,
        'package_amount' => $package_amount,
        'package_amount_1' => $package_amount_1,
        'package_amount_2' => $package_amount_2,
        'package_amount_3' => $package_amount_3,
        'zipcode' => $zipcode,
        'token_url' => $TOKEN_URL,
        'brand' => $brand,
        'publishable_key' => $publishable_key,
        'secret_key' => $secret_key,
        'title' => $title,
    );

    $d = json_encode($data);

    $curl = curl_init();
    curl_setopt_array($curl, array(
        // CURLOPT_URL => "https://crm.savtechdigital.com/api/squarepayment",
        CURLOPT_URL => "https://crm.deskpickle.com/api/squarepayment",
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_ENCODING => "",
        CURLOPT_MAXREDIRS => 10,
        CURLOPT_TIMEOUT => 30,
        CURLOPT_HTTP_VERSION => CURL_HTTP_VERSION_1_1,
        CURLOPT_CUSTOMREQUEST => "POST",
        CURLOPT_POSTFIELDS => $d,
        CURLOPT_HTTPHEADER => array('Content-Type: application/json'),
    ));

    $response = curl_exec($curl);
    $responseData = json_decode($response);
    // var_dump($responseData);die();

    $err = curl_error($curl);
    // Debugging: Print raw response and decoded data
    echo "<pre>";
    print_r($response . "/n");
    echo "</pre>";

    echo "<pre>";
    // var_dump($responseData);
    // die();
    echo "</pre>";
    // exit();
    curl_close($curl);

    if ($err) {
        $msg = "cURL Error: " . $err;
        $status = 0;
        header("Location: /payment-failed.php?TOKEN=" . urlencode($TOKEN_URL) . "&invoiceNo=" . urlencode($leadId) . "&msg=" . urlencode($msg));
        exit();
    } else {
        $status = $responseData->status ?? 0;
        if ($status == 1) {
            $msg = $responseData->message ?? 'Payment Successfuls';
            header("Location: /payment-successful.php?TOKEN=" . urlencode($TOKEN_URL) . "&invoiceNo=" . urlencode($leadId) . "&msg=" . urlencode($msg));
        } else {
            // $msg = $responseData->message ?? 'This transaction has been declined.';
            $msg = 'This transaction has been declined.';
            header("Location: /payment-failed.php?TOKEN=" . urlencode($TOKEN_URL) . "&invoiceNo=" . urlencode($leadId) . "&msg=" . urlencode($msg));
        }
        exit();
    }

    header("Location: /thank-you/?successMsg=" . urlencode($msg) . "&status=" . $status);
    exit();
} elseif ($_POST['account_type'] == 'authorize') {
    // var_dump("aa");die();
    // Collect POST data
    $cardnumber = $_POST['cardnumber'];
    $exp_month = $_POST['exp_month'];
    $exp_year = $_POST['exp_year'];
    $cvv = $_POST['cvc'];
    $zipcode = $_POST['zipcode'];
    $amount = $_POST['setprice'];
    $purpose = $_POST['description'];
    $purpose1 = $_POST['description1'];
    $purpose2 = $_POST['description2'];
    $purpose3 = $_POST['description3'];
    $userId = $_POST['user_id'];
    $balance_amount = $_POST['balance_amount'];
    $discount_amount = $_POST['discount_amount'];
    $tax_amount = $_POST['tax_amount'];
    $package_amount = $_POST['package_amount'];
    $package_amount_1 = $_POST['package_amount_1'];
    $package_amount_2 = $_POST['package_amount_2'];
    $package_amount_3 = $_POST['package_amount_3'];
    $fname = $_POST['fname'];
    $lname = $_POST['lname'];
    $email = $_POST['email'];
    $address = $_POST['address'];
    $phonenumber = $_POST['phonenumber'];
    $leadId = $_POST['lead_id'];
    $TOKEN_URL = $_POST['TOKEN'];
    $currency = $_POST['currency'];
    $brand = $_POST['brand'];
    // $portal_id = $_POST['portal_id'];
    $publishable_key = $_POST['publishable_key'];
    $secret_key = $_POST['secret_key'];
    $title = $_POST['title'];

    // Prepare data for API
    $data = array(
        'leadid' => $leadId,
        'currency' => $currency,
        'fname' => $fname,
        'lname' => $lname,
        'email' => $email,
        'purpose' => $purpose,
        'purpose1' => $purpose1,
        'purpose2' => $purpose2,
        'purpose3' => $purpose3,
        'amount' => $amount,
        'phonenumber' => $phonenumber,
        'user_id' => $userId,
        'address' => $address,
        'balance_amount' => $balance_amount,
        'discount_amount' => $discount_amount,
        'tax_amount' => $tax_amount,
        'package_amount' => $package_amount,
        'package_amount_1' => $package_amount_1,
        'package_amount_2' => $package_amount_2,
        'package_amount_3' => $package_amount_3,
        'cardnumber' => $cardnumber,
        'exp_month' => $exp_month,
        'exp_year' => $exp_year,
        'cvv' => $cvv,
        'token_url' => $TOKEN_URL,
        'brand' => $brand,
        'publishable_key' => $publishable_key,
        'secret_key' => $secret_key,
        'title' => $title,
    );

    $d = json_encode($data);
    // var_dump($d);die();

    $curl = curl_init();
    curl_setopt_array($curl, array(
        CURLOPT_URL => "https://crm.deskpickle.com/api/paynow",
        // CURLOPT_URL => "https://crm.deskpickle.com/api/paynow",
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_ENCODING => "",
        CURLOPT_MAXREDIRS => 10,
        CURLOPT_TIMEOUT => 30,
        CURLOPT_HTTP_VERSION => CURL_HTTP_VERSION_1_1,
        CURLOPT_CUSTOMREQUEST => "POST",
        CURLOPT_POSTFIELDS => $d,
        CURLOPT_HTTPHEADER => array('Content-Type: application/json'),
    ));

    $response = curl_exec($curl);
    $err = curl_error($curl);
    // Decode JSON response
    $responseData = json_decode($response, true); // true for associative array

    // Debugging: Print raw response and decoded data
    echo "<pre>";
    print_r($response . "/n");
    echo "</pre>";

    echo "<pre>";
    // var_dump($responseData);
    echo "</pre>";
    // exit();
    // Close the cURL session
    curl_close($curl);

    if ($err) {
        $msg = "cURL Error: " . $err;
        $status = 0;
    } else {
        // Assuming $responseData contains the array structure you provided
        $responseCode = $responseData['responseCode'] ?? null;
        $transactionMessage = $responseData['messages']['message'][0]['description'] ?? null;
        $transactionCode = $responseData['messages']['message'][0]['code'] ?? null;

        // Check if the transaction was approved
        if ($responseCode === '1' && $transactionCode === '1') {
            $msg = 'This transaction has been approved.';
            $status = 1;
            header("Location: /payment-successful.php?TOKEN=" . urlencode($TOKEN_URL) . "&invoiceNo=" . urlencode($leadId));
            exit();
        } else if ($responseCode === '4' || $transactionCode === '253') {
            $msg = 'This transaction has been approved.';
            $status = 1;
            header("Location: /payment-successful.php?TOKEN=" . urlencode($TOKEN_URL) . "&invoiceNo=" . urlencode($leadId));
            exit();
        } else {
            $msg = $responseData['errors']['error'][0]['errorText'] ?? 'Payment Unsuccessful';
            $status = $responseData['messages']['message'][0]['code'] ?? 'Unknown code';
            header("Location: /payment-failed.php?TOKEN=" . urlencode($TOKEN_URL) . "&invoiceNo=" . urlencode($leadId) . "&msg=" . urlencode($msg));
            exit();
        }
    }

    header("Location: /thank-you/?successMsg=" . urlencode($msg) . "&status=" . $status . "&invoiceNo=" . urlencode($leadId));
    exit();
} else {
    // Handle unexpected account type
    header("Location: /error-page/?errorMsg=" . urlencode("Invalid account type provided"));
    exit();
}
