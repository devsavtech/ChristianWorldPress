<?php
ob_start();
session_start();

date_default_timezone_set("America/Chicago");
$phpSelf = filter_input(INPUT_SERVER, 'PHP_SELF', FILTER_SANITIZE_URL);

// Function to get the real client IP address
if (!function_exists('getRealIpAddress')) {
    function getRealIpAddress()
    {
        // Check for shared internet/ISP IP
        if (!empty($_SERVER['HTTP_CLIENT_IP']) && filter_var($_SERVER['HTTP_CLIENT_IP'], FILTER_VALIDATE_IP)) {
            return $_SERVER['HTTP_CLIENT_IP'];
        }

        // Check for IPs passing through proxies
        if (!empty($_SERVER['HTTP_X_FORWARDED_FOR'])) {
            // Can be a comma-separated list of IPs
            $ipList = explode(',', $_SERVER['HTTP_X_FORWARDED_FOR']);
            foreach ($ipList as $ip) {
                $ip = trim($ip);
                if (filter_var($ip, FILTER_VALIDATE_IP)) {
                    return $ip;
                }
            }
        }

        // Check for IP from proxy
        if (!empty($_SERVER['HTTP_X_FORWARDED']) && filter_var($_SERVER['HTTP_X_FORWARDED'], FILTER_VALIDATE_IP)) {
            return $_SERVER['HTTP_X_FORWARDED'];
        }

        if (!empty($_SERVER['HTTP_X_CLUSTER_CLIENT_IP']) && filter_var($_SERVER['HTTP_X_CLUSTER_CLIENT_IP'], FILTER_VALIDATE_IP)) {
            return $_SERVER['HTTP_X_CLUSTER_CLIENT_IP'];
        }

        if (!empty($_SERVER['HTTP_FORWARDED_FOR']) && filter_var($_SERVER['HTTP_FORWARDED_FOR'], FILTER_VALIDATE_IP)) {
            return $_SERVER['HTTP_FORWARDED_FOR'];
        }

        if (!empty($_SERVER['HTTP_FORWARDED']) && filter_var($_SERVER['HTTP_FORWARDED'], FILTER_VALIDATE_IP)) {
            return $_SERVER['HTTP_FORWARDED'];
        }

        // Return REMOTE_ADDR if no proxy IP found
        return $_SERVER['REMOTE_ADDR'] ?? 'UNKNOWN';
    }
}

// if(isset/)
if (!isset($_REQUEST['TOKEN'])) {
    header('location:/');
    exit();
}
$token = $_REQUEST['TOKEN'];
$curl = curl_init();
curl_setopt_array($curl, array(
    CURLOPT_URL => "https://crm.deskpickle.com/api/leads/$token",
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_ENCODING => "",
    CURLOPT_MAXREDIRS => 10,
    CURLOPT_TIMEOUT => 30,
    CURLOPT_HTTP_VERSION => CURL_HTTP_VERSION_1_1,
    CURLOPT_CUSTOMREQUEST => "GET",
    CURLOPT_HTTPHEADER => array(
        'Content-Type: application/json',
    ),
));

$response = curl_exec($curl);
$err = curl_error($curl);

curl_close($curl);
$dataLeads = json_decode($response);

if ($response == "") {
    header('location:/');
    exit();
}
// VIEW COUNTER FUNCTION
function increment_view_counter($token)
{
    $url = "https://crm.deskpickle.com/api/leads/$token/views";
    $payload = json_encode([
        'source' => 'securitypayment',
        'sid'    => session_id(),
        'ip'     => getRealIpAddress()
    ]);

    $ch = curl_init();
    curl_setopt_array($ch, [
        CURLOPT_URL => $url,
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_CUSTOMREQUEST => 'POST',
        CURLOPT_POSTFIELDS => $payload,
        CURLOPT_TIMEOUT => 10,
        CURLOPT_HTTPHEADER => ['Content-Type: application/json']
    ]);
    $resp = curl_exec($ch);
    $err  = curl_error($ch);
    curl_close($ch);

    if ($err || !$resp) {
        return null;
    }

    $json = json_decode($resp);
    return isset($json->views) ? (int)$json->views : null;
}

// CALL VIEW COUNTER ONCE PER SESSION
$sessionViewKey = 'viewed_token_' . $token;
$view_count = null;

if (empty($_SESSION[$sessionViewKey])) {
    $view_count = increment_view_counter($token);
    $_SESSION[$sessionViewKey] = true;
}

$lead_id = $dataLeads->id;
$user_id = $dataLeads->user_id;
$fname = $dataLeads->fname;
$lname = $dataLeads->lname;
$phonenumber = $dataLeads->phonenumber;
$email = $dataLeads->email;
$address = $dataLeads->address;
$amount = $dataLeads->amount;
$balance_amount = $dataLeads->balance_amount;
$discount_amount = $dataLeads->discount_amount;
$tax_amount = $dataLeads->tax_amount;
$package_amount = $dataLeads->package_amount;
$package_amount_1 = $dataLeads->package_amount_1;
$package_amount_2 = $dataLeads->package_amount_2;
$package_amount_3 = $dataLeads->package_amount_3;
$zipcode = $dataLeads->zipcode;
$description = $dataLeads->description;
$description1 = $dataLeads->description1;
$description2 = $dataLeads->description2;
$description3 = $dataLeads->description3;
$currency = $dataLeads->currency;
$agreement = $dataLeads->agreements[0] ?? null;
$agreement_scope = $agreement->agreement_scope ?? '';
$project_duration = $agreement->project_duration ?? '';
$agreement_generated = $agreement->generated_at ?? false;
$agreement_accepted = $agreement->accepted_at ?? false;

$_SESSION['description'] = $description;
$_SESSION['description1'] = $description1;
$_SESSION['description2'] = $description2;
$_SESSION['description3'] = $description3;
$_SESSION['package_amount'] = $package_amount;
$_SESSION['package_amount_1'] = $package_amount_1;
$_SESSION['package_amount_2'] = $package_amount_2;
$_SESSION['package_amount_3'] = $package_amount_3;
$_SESSION['discount_amount'] = $discount_amount;
$_SESSION['balance_amount'] = $balance_amount;
$_SESSION['tax_amount'] = $tax_amount;
$_SESSION['setprice'] = $amount;
$_SESSION['user_id'] = $user_id;
$_SESSION['lead_id'] = $dataLeads->id;
$_SESSION['name'] = $dataLeads->fname . " " . $dataLeads->lname;
$_SESSION['agreement_scope'] = $agreement_scope;
$_SESSION['project_duration'] = $project_duration;

if ($currency == "USD") {
    $symbol = "$";
} elseif ($currency == "GBP") {
    $symbol = "£";
} elseif ($currency == "AUD") {
    $symbol = "$";
} elseif ($currency == "CAD") {
    $symbol = "$";
} elseif ($currency == "EUR") {
    $symbol = "€";
}

error_reporting(E_ALL);
ini_set('display_errors', 1);
$brandurl = array(
    'brandurl' => $dataLeads->brand,
    'amount' => $dataLeads->amount,
);
$brandurl = json_encode($brandurl);
$curl = curl_init();
curl_setopt_array($curl, array(
    CURLOPT_URL => "https://crm.deskpickle.com/api/accountkey",
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_ENCODING => "",
    CURLOPT_MAXREDIRS => 10,
    CURLOPT_TIMEOUT => 30,
    CURLOPT_HTTP_VERSION => CURL_HTTP_VERSION_1_1,
    CURLOPT_CUSTOMREQUEST => "POST",
    CURLOPT_POSTFIELDS => $brandurl,
    CURLOPT_HTTPHEADER => array(
        'Content-Type: application/json',
    ),
));
$response = curl_exec($curl);
$err = curl_error($curl);
curl_close($curl);
$keys = json_decode($response);
$account_type = $keys->data->account_type;
$publishable_key = $keys->data->publishable_key;
$secret_key = $keys->data->secret_key;
$title = $keys->data->title;
// var_dump($keys);die();
?>

<!DOCTYPE html>
<html lang="en-US">

<head>
    <?php
    if (isset($_SERVER['HTTPS'])) {
        $requesMet = "https";
    } else {
        $requesMet = "http";
    }
    ?>
    <base href="<?php echo $requesMet . '://' . $_SERVER['HTTP_HOST'] . '/'; ?>">

    <meta http-equiv="content-type" content="text/html;charset=UTF-8" />
    <title>Secure Payment || Christian World Press</title>
    <meta name="description" content="">

    <link rel="icon" type="image/png" href="favicon/favicon-32x32.png">
    <link rel="icon" type="image/x-icon" href="favicon/favicon-32x32.png">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&display=swap" rel="stylesheet">
    <?php include_once('includes/styles.php'); ?>

    <style>
        body {
            font-family: "DM Sans", sans-serif;
            font-optical-sizing: auto;
            font-style: normal;
            background-color: #f8f9fa;
            background: url('img/bg.jpg');
            background-size: cover;
            background-position: center;
            background-repeat: none;
            color: #333;
        }

        * {
            user-select: none;
        }

        .btn-payment.loading {
            background-color: #95a5a6 !important;
            cursor: not-allowed !important;
            pointer-events: none !important;
        }

        .account-alert {
            border-radius: 5px;
            padding: 15px;
        }

        .page-header {
            text-align: center;
            margin: 10px 0;
        }

        .page-title {
            font-size: 2.2rem;
            font-weight: 600;
            margin-bottom: 10px;
        }

        .page-subtitle {
            font-size: 1.5rem;
            font-weight: 500;
            margin-bottom: 10px;
        }

        .page-description {
            font-size: 1.1rem;
            color: #555;
            padding: 0% 10%;
        }

        .payment-card {
            padding: 25px;
            margin-bottom: 30px;
            background: rgb(255 255 255 / 72%);
            border-radius: 16px;
            box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1);
            backdrop-filter: blur(5px);
            -webkit-backdrop-filter: blur(5px);
            border: 1px solid rgba(255, 255, 255, 0.3);
        }

        .card-header {
            border-bottom: 1px solid #eee;
            padding-bottom: 15px;
            margin-bottom: 20px;
            background-color: #ecfff1;
            padding-bottom: 8px;
            border-radius: 8px !important;
        }

        .review-card {
            background-color: white;
            border-radius: 8px;
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
            padding: 20px;
            margin-bottom: 25px;
            text-align: center;
        }

        .stars {
            color: #ffc107;
            font-size: 18px;
            margin-bottom: 10px;
        }

        .text-success {
            color: #aa3fd1 !important;
        }

        .review-text {
            font-size: 0.95rem;
            color: #555;
            font-style: italic;
            margin-bottom: 10px;
        }

        .reviewer {
            font-weight: 600;
            font-size: 0.9rem;
            color: #333;
        }

        .text-primary {
            color: #242424 !important;
        }

        .reviewer-company {
            font-size: 0.8rem;
            color: #777;
        }

        .form-control {
            padding: 12px;
            border-radius: 4px;
            border: 1px solid #ddd;
            margin-bottom: 15px;
        }

        .form-label {
            font-weight: 500;
            margin-bottom: 8px;
            color: #444;
        }

        .btn-payment {
            background-color: #2ecc71;
            color: white;
            border: none;
            padding: 12px 25px;
            border-radius: 4px;
            font-weight: 600;
            width: 100%;
            margin-top: 15px;
        }

        .btn-payment:hover {
            background-color: #27ae60;
            color: white;
        }

        .btn-payment:disabled {
            background-color: #95a5a6;
            cursor: not-allowed;
        }

        .payment-info {
            font-size: 0.9rem;
            color: #666;
            margin-top: 15px;
        }

        .payment-info a {
            color: #3498db;
            text-decoration: none;
        }

        .card-icons {
            margin-bottom: 15px;
        }

        .billing-section {
            margin-top: 20px;
        }

        .package-table {
            margin-top: 30px;
            width: 100%;
        }

        .package-table th {
            font-weight: 600;
            color: #444;
        }

        .package-check {
            width: 20px;
            margin-right: 10px;
        }

        .btn-primary {
            background: #000;
            border-color: #0bce5e
        }

        .btn-primary:hover {
            background: #000;
            border-color: #0bce5e
        }

        .table td,
        .table th {
            border-top: none;
            border-bottom: 1px solid #e9e9e9
        }

        .logoa {
            width: 18%;
            pointer-events: none;
        }

        .desk-hide {
            display: none;
        }

        /* PayPal specific styles */
        .paypal-container {
            text-align: center;
            padding: 20px 0;
        }

        .paypal-info {
            background-color: #f8f9fa;
            border-radius: 8px;
            padding: 15px;
            margin-bottom: 20px;
            font-size: 0.9rem;
            color: #666;
        }

        /* Agreement Section Styles */
        /* Enhanced Package Table Styles */
        .payment-card.package-table {
            overflow: hidden;
            background: rgb(255 255 255 / 67%);
            border-radius: 16px;
            box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1);
            backdrop-filter: blur(20px);
            -webkit-backdrop-filter: blur(5px);
            border: 1px solid rgba(255, 255, 255, 0.3);
        }

        .table {
            margin-bottom: 0;
        }

        .table th {
            font-weight: 600;
            font-size: 0.875rem;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            color: #495057;
            border-bottom: 2px solid #dee2e6;
        }

        .table td,
        .table th {
            border-top: 1px solid #f1f3f4;
            vertical-align: middle;
        }

        /* Agreement Section */

        .agreement-row:hover {
            background: #e9ecef;
        }

        .services-preview {
            max-width: 300px;
        }

        .service-preview-item {
            display: flex;
            align-items: center;
            margin-bottom: 0.25rem;
            line-height: 1.3;
        }

        .service-preview-item:last-child {
            margin-bottom: 0;
        }

        /* Package Rows */
        .package-row:hover {
            background: #f8f9fa;
        }

        /* Calculation Rows */
        .calculation-row {
            font-size: 0.9rem;
        }

        /* Total Row */
        .total-row {
            border-top: 3px solid #242424 !important;
            font-weight: 600;
        }

        .border-top-2 {
            border-top: 2px solid #dee2e6 !important;
        }

        /* Badges */
        .badge {
            font-size: 0.75rem;
            padding: 0.35em 0.65em;
        }

        .badge-info {
            background-color: #17a2b8;
        }

        .badge-success {
            background-color: #aa3fd1;
        }

        .badge-primary {
            background-color: #aa3fd1;
        }

        /* Modal Services */
        .services-full-list {
            max-height: 400px;
            overflow-y: scroll;
            overflow-x: hidden;
        }

        .service-full-item {
            transition: all 0.3s ease;
        }

        .service-full-item:hover {
            box-shadow: 0 2px 8px rgba(0, 123, 255, 0.15);
            border-color: #242424 !important;
        }

        .service-number .badge {
            width: 30px;
            height: 30px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: bold;
        }

        .paid-badge {
            position: absolute;
            left: 0px;
            top: 0px;
            opacity: 1;
            max-width: 250px;
            pointer-events: none;
            filter: drop-shadow(5px 5px 5px #00000038);
        }

        /* Responsive Design */
        @media (max-width: 768px) {
            .mob-hide {
                display: none !important;
            }

            .paid-badge {
                max-width: 110px;
            }

            .table th,
            .table td {
                padding: 0.5rem;
                font-size: 0.875rem;
            }

            .services-preview {
                max-width: none;
            }

            .service-preview-item {
                flex-direction: column;
                align-items: flex-start;
            }

            .h4 {
                font-size: 1.25rem;
            }

            .h5 {
                font-size: 1.125rem;
            }

            .logoa {
                width: 50%;
            }
        }

        #agreement-consent {
            transform: scale(1.5);
            transform-origin: left center;
            margin-right: 8px;
        }

        /* Hover Effects */
        .table-hover tbody tr:hover {
            background-color: rgba(0, 123, 255, 0.05);
        }

        /* Animation */
        .badge,
        .btn {
            transition: all 0.3s ease;
        }

        .btn:hover {
            transform: translateY(-1px);
        }

        .agreement-section {
            margin-top: 30px;
            padding: 20px;
            background-color: #f8f9fa;
            border-radius: 8px;
        }

        .consent-section {
            margin-top: 20px;
            font-size: 0.9rem;
        }

        .consent-checkbox {
            display: flex;
            align-items: center;
        }

        .consent-checkbox input[type="checkbox"] {
            margin-right: 10px;
        }

        .agreement-link {
            color: #242424;
            text-decoration: none;
        }

        .agreement-link:hover {
            text-decoration: underline;
        }

        .error-message {
            color: red;
            display: none;
        }
    </style>
</head>

<body>
    <?php if ($dataLeads->status === 'paid'): ?><img src="img/paid-badge.png" class="paid-badge" alt="Paid Badge" />
    <?php endif; ?>
    <div class="container">
        <!-- Account Alert -->
        <div class="account-alert">
            <div class="text-center">
                <img class="img-fluid logoa" src="img/logo.png">
            </div>
        </div>

        <!-- Page Header -->
        <div class="page-header">
            <h1 class="page-title">Dear <span style="text-transform: capitalize;"><?php echo $fname; ?> <?php echo $lname; ?></span>,</h1>
            <h2 class="page-subtitle">Thank You for Trusting Christian World Press</h2>
            <p class="page-description">You're just one payment away from accessing everything you need to move forward. Whether you're just getting started or continuing your journey — we're excited to support what's next.</p>
        </div>

        <?php if ($dataLeads->status === NULL): ?>
            <div class="row">
                <!-- Left Reviews Column -->
                <div class="col-md-3 mob-hide" style="display: flex; flex-direction: column; justify-content: center;">
                </div>

                <!-- Center Payment Form Column -->
                <div class="col-md-6">

                    <div class="payment-card">
                        <!-- Original Payment Methods -->
                        <div class="card-header text-center">
                            <h3>Credit Card Details</h3>
                            <div class="card-icons">
                                <img src="https://cdn.jsdelivr.net/npm/payment-icons@1.0.0/min/flat/visa.svg" width="40">
                                <img src="https://cdn.jsdelivr.net/npm/payment-icons@1.0.0/min/flat/mastercard.svg" width="40">
                                <img src="https://cdn.jsdelivr.net/npm/payment-icons@1.0.0/min/flat/amex.svg" width="40">
                            </div>
                        </div>

                        <!-- Payment Form -->
                        <form action="stripecharge.php" method="post" id="payment-form">
                            <!-- Hidden fields -->
                            <input type="hidden" name="id" id="lead_id" value="<?php echo $lead_id; ?>" class="form-control">
                            <input type="hidden" name="currency" id="currency" value="<?php echo $currency; ?>" class="form-control">
                            <input type="hidden" name="TOKEN" id="TOKEN" value="<?php echo $token; ?>" class="form-control">
                            <input type="hidden" name="brand" id="brand" value="<?php echo $dataLeads->brand; ?>" class="form-control">
                            <input type="hidden" name="setprice" id="amount" value="<?php echo $amount; ?>">
                            <input type="hidden" name="user_id" id="user_id" value="<?php echo $user_id; ?>">
                            <input type="hidden" name="lead_id" id="lead_id" value="<?php echo $lead_id; ?>">
                            <input type="hidden" name="address" id="address" value="<?php echo $address; ?>">
                            <input type="hidden" name="description" id="description" value="<?php echo $description; ?>">
                            <input type="hidden" name="account_type" id="account_type" value="<?php echo $account_type; ?>">
                            <input type="hidden" name="publishable_key" id="publishable_key" value="<?php echo $publishable_key; ?>">
                            <input type="hidden" name="secret_key" id="secret_key" value="<?php echo $secret_key; ?>">
                            <input type="hidden" name="title" id="title" value="<?php echo $title; ?>">
                            <input type="hidden" name="description1" id="description1" value="<?php echo $description1 ?? ''; ?>">
                            <input type="hidden" name="description2" id="description2" value="<?php echo $description2 ?? ''; ?>">
                            <input type="hidden" name="description3" id="description3" value="<?php echo $description3 ?? ''; ?>">
                            <input type="hidden" name="balance_amount" id="balance_amount" value="<?php echo $balance_amount ?? ''; ?>">
                            <input type="hidden" name="discount_amount" id="discount_amount" value="<?php echo $discount_amount ?? ''; ?>">
                            <input type="hidden" name="tax_amount" id="tax_amount" value="<?php echo $tax_amount ?? ''; ?>">
                            <input type="hidden" name="package_amount" id="package_amount" value="<?php echo $package_amount ?? ''; ?>">
                            <input type="hidden" name="package_amount_1" id="package_amount_1" value="<?php echo $package_amount_1 ?? ''; ?>">
                            <input type="hidden" name="package_amount_2" id="package_amount_2" value="<?php echo $package_amount_2 ?? ''; ?>">
                            <input type="hidden" name="package_amount_3" id="package_amount_3" value="<?php echo $package_amount_3 ?? ''; ?>">
                            <input type="hidden" name="zipcode" id="zipcode" value="<?php echo $zipcode ?? ''; ?>">

                            <!-- User Information Fields -->
                            <div class="row mb-3">
                                <div class="col-md-6">
                                    <div class="form-group">
                                        <label for="fname" class="form-label">First Name</label>
                                        <input type="text" name="fname" id="fname" value="<?php echo $fname; ?>" class="form-control">
                                    </div>
                                </div>
                                <div class="col-md-6">
                                    <div class="form-group">
                                        <label for="lname" class="form-label">Last Name</label>
                                        <input type="text" name="lname" id="lname" value="<?php echo $lname; ?>" class="form-control">
                                    </div>
                                </div>
                            </div>

                            <div class="row mb-3">
                                <div class="col-md-6">
                                    <div class="form-group">
                                        <label for="email" class="form-label">Email</label>
                                        <input type="text" name="email" id="email" value="<?php echo $email; ?>" class="form-control">
                                    </div>
                                </div>
                                <div class="col-md-6">
                                    <div class="form-group">
                                        <label for="phonenumber" class="form-label">Phone Number</label>
                                        <input type="text" name="phonenumber" id="phonenumber" value="<?php echo $phonenumber; ?>" class="form-control">
                                    </div>
                                </div>
                            </div>

                            <!-- Payment Method Specific Fields -->
                            <?php if ($account_type == 'usaepay'): ?>
                                <div class="row">
                                    <div class="col-md-6">
                                        <div class="form-group">
                                            <label class="form-label">CARD NUMBER</label>
                                            <input class="form-control" type="number" name="cardnumber" placeholder="1234 1234 1234 1234" autocomplete="off" required="">
                                        </div>
                                    </div>
                                    <div class="col-md-6">
                                        <div class="form-group">
                                            <label class="form-label">Zip Code</label>
                                            <input class="form-control" type="text" name="zipcode" placeholder="123" autocomplete="off" required="">
                                        </div>
                                    </div>
                                </div>
                                <div class="row">
                                    <div class="col-md-3">
                                        <div class="form-group">
                                            <div><label class="form-label" for="EXPIRY">EXPIRY MONTH</label></div>
                                            <div class=""><input class="form-control" type="text" name="exp_month" placeholder="MM" minlength="2" maxlength="2" required=""></div>
                                        </div>
                                    </div>
                                    <div class="col-md-3">
                                        <div class="form-group">
                                            <div><label class="form-label" for="EXPIRY">EXPIRY YEAR</label></div>
                                            <div class=""><input class="form-control" type="text" name="exp_year" placeholder="YY" minlength="2" maxlength="2" required=""></div>
                                        </div>
                                    </div>
                                    <div class="col-md-6">
                                        <div class="form-group">
                                            <label class="form-label">CVC CODE</label>
                                            <input class="form-control" type="text" name="cvc" placeholder="CVC" autocomplete="off" required="">
                                        </div>
                                    </div>
                                </div>
                                <div class="text-center">
                                    <button type="submit" class="btn btn-payment" id="payment-btn">Pay Now <?php echo $symbol . '' . $amount ?></button>
                                </div>
                            <?php elseif ($account_type == 'stripe'): ?>
                                <div class="form-row">
                                    <div id="card-element" class="form-control"></div>
                                    <div id="card-errors" role="alert"></div>
                                     <div class="col-md-8">
                                        <div class="form-group">
                                            <label class="form-label">Billing Address</label>
                                            <input class="form-control" type="text" name="address" value="<?php echo $address ?>" placeholder="Billing Address" autocomplete="off" required="" />
                                        </div>
                                    </div>
                                    <div class="col-md-4">
                                        <div class="form-group">
                                            <label class="form-label">Billing Zipcode</label>
                                            <input class="form-control" type="text" name="zipcode" value="" placeholder="Billing Zipcode" autocomplete="off" required="" />
                                        </div>
                                    </div>
                                </div>
                                <div class="text-center"><br><button class="btn btn-payment" id="payment-btn">Pay Now <?php echo $symbol . '' . $amount ?></button></div>
                            <?php elseif ($account_type == 'paypal'): ?>
                                <div id="paypal-button-container"></div>
                            <?php elseif ($account_type == 'square'): ?>
                                <div class="form-row">
                                    <div id="card-container" style="border: none;" class="form-control"></div>
                                    <div id="card-errors" role="alert" style="color: red;"></div>
                                </div>
                                <div class="text-center mt-5"><br><button type="submit" class="btn btn-payment" id="card-button" data-amount="<?php echo $amount; ?>">Pay Now <?php echo $symbol . '' . $amount ?></button></div>
                            <?php elseif ($account_type == 'authorize'): ?>
                                <div class="row">
                                    <div class="col-md-12">
                                        <div class="form-group">
                                            <label class="form-label">Card Number</label>
                                            <input class="form-control" type="number" value="" name="cardnumber" placeholder="1234 1234 1234 1234" autocomplete="off" required="" />
                                        </div>
                                    </div>
                                </div>
                                <div class="row">
                                    <div class="col-md-3">
                                        <div class="form-group">
                                            <div><label class="form-label" for="EXPIRY">Expiry Month</label></div>
                                            <div class=""><input class="form-control" type="number" value="" name="exp_month" placeholder="MM" oninput="this.value = this.value.slice(0, 2);" required="" /></div>
                                        </div>
                                    </div>
                                    <div class="col-md-3">
                                        <div class="form-group">
                                            <div><label class="form-label" for="EXPIRY">Expiry Year</label></div>
                                            <div class=""><input class="form-control" type="number" value="" name="exp_year" placeholder="YYYY" oninput="this.value = this.value.slice(0, 4);" required="" /></div>
                                        </div>
                                    </div>
                                    <div class="col-md-6">
                                        <div class="form-group">
                                            <label class="form-label">CVV Code</label>
                                            <input class="form-control" type="number" name="cvc" value="" placeholder="CVC" autocomplete="off" required="" />
                                        </div>
                                    </div>
                                    <div class="col-md-8">
                                        <div class="form-group">
                                            <label class="form-label">Billing Address</label>
                                            <input class="form-control" type="text" name="address" value="<?php echo $address ?>" placeholder="Billing Address" autocomplete="off" required="" />
                                        </div>
                                    </div>
                                    <div class="col-md-4">
                                        <div class="form-group">
                                            <label class="form-label">Billing Zipcode</label>
                                            <input class="form-control" type="text" name="zipcode" value="" placeholder="Billing Zipcode" autocomplete="off" required="" />
                                        </div>
                                    </div>
                                </div>
                                <div class="text-center">
                                    <button type="submit" class="btn btn-payment" id="payment-btn">Pay Now <?php echo $symbol . '' . $amount ?></button>
                                </div>
                            <?php endif ?>
                            <div class="consent-section">
                                <div class="consent-checkbox">
                                    <input type="checkbox" id="agreement-consent" name="agreement_consent" required>
                                    <label for="agreement-consent" style="font-size:12px; margin-bottom:0px">
                                        I have read, understood, and agree to the terms of the
                                        <a href="agreement-pdf.php?TOKEN=<?php echo $token; ?>" target="_blank" class="agreement-link">Client Service Agreement.</a>
                                    </label>
                                </div>
                                <div class="error-message" id="agreement-error">
                                    Please accept the agreement terms to proceed with payment.
                                </div>
                            </div>
                        </form>
                    </div>

                </div>

                <!-- Right Reviews Column -->
                <div class="col-md-3 mob-hide" style="display: flex; flex-direction: column; justify-content: center;">
                </div>
            </div>
        <?php endif; ?>

        <!-- Enhanced Package Table -->
        <?php if (isset($_REQUEST['TOKEN'])): ?>
            <div class="payment-card package-table">
                <div class="table-responsive">
                    <table class="table table-hover mb-0">
                        <!-- Agreement Details Section -->
                        <?php if (!empty($agreement_scope) || !empty($project_duration)): ?>
                            <thead class="">
                                <tr>
                                    <th colspan="4" class="text-center py-3 border-bottom-0">
                                        <h5 class="mb-1 text-primary"><i class="fas fa-file-contract mr-2"></i>Service Agreement Details</h5>
                                        <small class="text-muted">Project overview and timeline</small>
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                <?php if (!empty($agreement_scope)): ?>
                                    <tr class="agreement-row">
                                        <td class="py-3" colspan="2">
                                            <i class="fas fa-tasks mr-2"></i><strong>Services Included</strong>
                                            <div class="services-preview mt-2">
                                                <?php
                                                $services = explode("\n", trim($agreement_scope));
                                                $preview_services = array_slice($services, 0, 3);
                                                $remaining_count = count($services) - 3;

                                                foreach ($preview_services as $service):
                                                    $service = trim($service);
                                                    if (!empty($service)):
                                                        $service = preg_replace('/[\x{1F600}-\x{1F64F}]|[\x{1F300}-\x{1F5FF}]|[\x{1F680}-\x{1F6FF}]|[\x{1F1E0}-\x{1F1FF}]|[\x{2600}-\x{26FF}]|[\x{2700}-\x{27BF}]/u', '', $service);
                                                        $service = preg_replace('/[^\p{L}\p{N}\s\-\(\)\&\.\,\/\:]/u', '', $service);
                                                        $service = trim($service);
                                                        if (!empty($service)):
                                                ?>
                                                            <div class="service-preview-item">
                                                                <i class="fas fa-check text-success mr-1"></i><small><?php echo htmlspecialchars($service); ?></small>
                                                            </div>
                                                <?php endif;
                                                    endif;
                                                endforeach; ?>

                                                <?php if ($remaining_count > 0): ?>
                                                    <div class="service-preview-item mt-2">
                                                        <a href="#" class="text-primary" onclick="showAllServices(event)">
                                                            <i class="fas fa-plus-circle mr-1"></i><small>+<?php echo $remaining_count; ?> more services</small>
                                                        </a>
                                                    </div>
                                                <?php endif; ?>
                                            </div>
                                        </td>
                                        <td class="py-3 text-center">
                                            <div class="mt-2"><?php echo !empty($project_duration) ? '1-' . htmlspecialchars($project_duration) . ' months' : 'N/A'; ?></div>
                                        </td>
                                        <td class="py-3 text-right">
                                            <?php if ($dataLeads->status === 'paid' && $agreement_accepted != null): ?>
                                                <button type="button" class="btn btn-sm btn-primary download-agreement-btn" data-token="<?php echo $lead_id; ?>" onclick="signedAgreement('<?php echo $lead_id; ?>')">
                                                    <i class="fas fa-download mr-1"></i>Signed Agreement
                                                </button>
                                            <?php else: ?>
                                                <button type="button" class="btn btn-sm btn-primary download-agreement-btn" data-token="<?php echo $token; ?>" onclick="downloadAgreement('<?php echo $token; ?>')">
                                                    <i class="fas fa-download mr-1"></i>Download Agreement
                                                </button>
                                            <?php endif; ?>
                                        </td>
                                    </tr>
                                <?php endif; ?>
                                <tr>
                                    <td colspan="4" class="border-top-2 py-2"></td>
                                </tr>
                            </tbody>
                        <?php endif; ?>

                        <!-- Package Items Section -->
                        <thead class="">
                            <tr>
                                <th class="py-3">ITEM DESCRIPTION</th>
                                <th class="py-3"></th>
                                <th class="py-3 text-center">TYPE</th>
                                <th class="py-3 text-right">AMOUNT</th>
                            </tr>
                        </thead>
                        <tbody>
                            <?php if (!empty($description)): ?>
                                <tr class="package-row">
                                    <td class="py-3"><i class="fas fa-check-circle text-success mr-2"></i><?php echo $description ?></td>
                                    <td class="py-3"></td>
                                    <td class="py-3 text-center"><small class="text-muted">Package Amount</small></td>
                                    <td class="py-3 text-right font-weight-bold"><?php echo $symbol . ' ' . number_format($package_amount, 2) ?></td>
                                </tr>
                            <?php endif; ?>

                            <?php if (!empty($description1)): ?>
                                <tr class="package-row">
                                    <td class="py-3"><i class="fas fa-check-circle text-success mr-2"></i><?php echo $description1 ?></td>
                                    <td class="py-3"></td>
                                    <td class="py-3 text-center"><small class="text-muted">Package Amount</small></td>
                                    <td class="py-3 text-right font-weight-bold"><?php echo $symbol . ' ' . number_format($package_amount_1 ?? 0, 2); ?></td>
                                </tr>
                            <?php endif; ?>

                            <?php if (!empty($description2)): ?>
                                <tr class="package-row">
                                    <td class="py-3"><i class="fas fa-check-circle text-success mr-2"></i><?php echo $description2 ?></td>
                                    <td class="py-3"></td>
                                    <td class="py-3 text-center"><small class="text-muted">Package Amount</small></td>
                                    <td class="py-3 text-right font-weight-bold"><?php echo $symbol . ' ' . number_format($package_amount_2 ?? 0, 2) ?></td>
                                </tr>
                            <?php endif; ?>

                            <?php if (!empty($description3)): ?>
                                <tr class="package-row">
                                    <td class="py-3"><i class="fas fa-check-circle text-success mr-2"></i><?php echo $description3 ?></td>
                                    <td class="py-3"></td>
                                    <td class="py-3 text-center"><small class="text-muted">Package Amount</small></td>
                                    <td class="py-3 text-right font-weight-bold"><?php echo $symbol . ' ' . number_format($package_amount_3 ?? 0, 2) ?></td>
                                </tr>
                            <?php endif; ?>

                            <!-- Calculation Rows -->
                            <?php if ($package_amount_1 !== null || $package_amount_2 !== null || $package_amount_3 !== null):
                                $total_package_amount = $package_amount + ($package_amount_1 ?? 0) + ($package_amount_2 ?? 0) + ($package_amount_3 ?? 0); ?>
                                <tr class="calculation-row">
                                    <td class="py-2"></td>
                                    <td class="py-2"></td>
                                    <td class="py-2 text-center"><strong>Sub Total</strong></td>
                                    <td class="py-2 text-right font-weight-bold"><?php echo $symbol . ' ' . number_format($total_package_amount, 2) ?></td>
                                </tr>
                            <?php endif; ?>

                            <?php if (($discount_amount ?? 0) > 0): ?>
                                <tr class="calculation-row discount-row">
                                    <td class="py-2"></td>
                                    <td class="py-2"></td>
                                    <td class="py-2 text-center"><strong class="text-success">Discount Applied</strong></td>
                                    <td class="py-2 text-right font-weight-bold text-success">-<?php echo $symbol . ' ' . number_format($discount_amount, 2); ?></td>
                                </tr>
                            <?php endif; ?>

                            <?php if (($tax_amount ?? 0) > 0): ?>
                                <tr class="calculation-row">
                                    <td class="py-2"></td>
                                    <td class="py-2"></td>
                                    <td class="py-2 text-center"><strong>Tax (<?php echo number_format($tax_amount, 2) ?>%)</strong></td>
                                    <td class="py-2 text-right"><small class="text-muted">Included</small></td>
                                </tr>
                            <?php endif; ?>

                            <!-- Total Row -->
                            <tr class="total-row">
                                <td class="py-4">
                                    <strong class="text-primary">
                                        <?php if (($balance_amount ?? 0) > 0): ?>
                                            BALANCE AMOUNT: <?php echo $symbol . ' ' . number_format($balance_amount, 2); ?>
                                        <?php endif; ?>
                                    </strong>
                                </td>
                                <td class="py-4"></td>
                                <td class="py-4 text-center">
                                    <?php if ($dataLeads->status === 'paid'): ?>
                                        <strong class="h5 mb-0 text-primary">Amount Paid</strong>
                                    <?php else: ?>
                                        <strong class="h5 mb-0 text-primary">Amount Due Today</strong>
                                    <?php endif; ?>
                                </td>
                                <td class="py-4 text-right">
                                    <strong class="h4 mb-0"><?php echo $symbol . ' ' . number_format($amount, 2) ?></strong>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        <?php endif; ?>
    </div>

    <!-- Services Modal -->
    <div class="modal fade" id="servicesModal" tabindex="-1" aria-labelledby="servicesModalLabel" aria-hidden="true">
        <div class="modal-dialog modal-lg">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title" id="servicesModalLabel"><i class="fas fa-tasks mr-2"></i>All Included Services</h5>
                    <button type="button" class="close" data-bs-dismiss="modal" aria-label="Close"><span aria-hidden="true">×</span></button>
                </div>
                <div class="modal-body">
                    <div class="services-full-list">
                        <?php if (!empty($agreement_scope)): ?>
                            <?php
                            $all_services = explode("\n", trim($agreement_scope));
                            $service_count = 1;
                            foreach ($all_services as $service):
                                $service = trim($service);
                                if (!empty($service)):
                                    $service = preg_replace('/[\x{1F600}-\x{1F64F}]|[\x{1F300}-\x{1F5FF}]|[\x{1F680}-\x{1F6FF}]|[\x{1F1E0}-\x{1F1FF}]|[\x{2600}-\x{26FF}]|[\x{2700}-\x{27BF}]/u', '', $service);
                                    $service = preg_replace('/[^\p{L}\p{N}\s\-\(\)\&\.\,\/\:]/u', '', $service);
                                    $service = trim($service);
                                    if (!empty($service)):
                            ?>
                                        <div class="service-full-item d-flex align-items-start mb-3 p-3 border rounded">
                                            <div class="service-number mr-3"><span class="badge badge-primary"><?php echo $service_count++; ?></span></div>
                                            <div class="service-content"><i class="fas fa-check text-success mr-2"></i><?php echo htmlspecialchars($service); ?></div>
                                        </div>
                            <?php endif;
                                endif;
                            endforeach; ?>
                        <?php endif; ?>
                    </div>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                </div>
            </div>
        </div>
    </div>
    <!-- Bootstrap JS Bundle with Popper -->
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0-alpha1/dist/js/bootstrap.bundle.min.js"></script>
    <script src="https://ajax.googleapis.com/ajax/libs/jquery/3.5.1/jquery.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/sweetalert2@10.13.0/dist/sweetalert2.all.min.js"></script>
    <script>
        <?php if (isset($_SESSION['paymentSuccess'])): ?>
            swal('Payment Successfully Done!');
            <?php unset($_SESSION['paymentSuccess']); ?>
        <?php endif; ?>

        <?php if (isset($_REQUEST['error'])): ?>
            swal({
                title: "Error",
                text: "<?php echo addslashes($_REQUEST['error']); ?>",
                icon: "warning",
            }).then(function(isConfirm) {
                if (isConfirm) {
                    window.location.href = "securitypayment.php?TOKEN=<?php echo $token; ?>";
                }
            });
        <?php endif; ?>

        <?php if (isset($_GET['successMsg'])): ?>
            swal('Done', '<?php echo addslashes($_GET['successMsg']); ?>', 'success');
        <?php endif; ?>

        <?php if (isset($_GET['errorMsg'])): ?>
            swal('Error', '<?php echo addslashes($_GET['errorMsg']); ?>', 'warning');
        <?php endif; ?>
    </script>
    <script>
        // Simple Pay Now button loader
        $(document).ready(function() {

            // Also handle form submission
            $('#payment-form').on('submit', function() {
                const button = $('#payment-btn');
                const accountType = '<?php echo $account_type; ?>';

                if (accountType !== 'paypal' && !button.hasClass('loading')) {
                    button.html('<i class="fas fa-spinner fa-spin mr-1"></i>Processing...');
                    button.addClass('loading');
                    button.prop('disabled', true);
                }
            });
        });
    </script>

    <script>
        function downloadAgreement(token) {
            const btn = event.target;
            const originalHtml = btn.innerHTML;
            btn.innerHTML = '<i class="fas fa-spinner fa-spin mr-1"></i>Downloading...';
            btn.disabled = true;

            const baseUrl = (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') ? 'https://crm.deskpickle.com' : 'https://crm.deskpickle.com';
            const downloadUrl = `${baseUrl}/api/leads/${token}/download-agreement`;
            const link = document.createElement('a');
            link.href = downloadUrl;
            link.download = true;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            setTimeout(() => {
                btn.innerHTML = originalHtml;
                btn.disabled = false;
            }, 2000);
        }

        function signedAgreement(lead_id) {
            const btn = event.target;
            const originalHtml = btn.innerHTML;
            btn.innerHTML = '<i class="fas fa-spinner fa-spin mr-1"></i>Downloading...';
            btn.disabled = true;

            const baseUrl = (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') ? 'https://crm.deskpickle.com' : 'https://crm.deskpickle.com';
            console.log(baseUrl);
            const downloadUrl = `${baseUrl}/api/payments/${lead_id}/signed-agreement`;
            console.log(downloadUrl);
            const link = document.createElement('a');
            link.href = downloadUrl;
            link.download = true;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            setTimeout(() => {
                btn.innerHTML = originalHtml;
                btn.disabled = false;
            }, 2000);
        }

        function showAllServices(event) {
            event.preventDefault();
            $('#servicesModal').modal('show');
        }

        document.addEventListener('DOMContentLoaded', function() {
            const style = document.createElement('style');
            style.textContent = `
                .download-agreement-btn { transition: all 0.3s ease; }
                .download-agreement-btn:hover { transform: translateY(-2px); box-shadow: 0 4px 8px rgba(0, 123, 255, 0.3); }
                .service-preview-item a { text-decoration: none; transition: all 0.3s ease; }
                .service-preview-item a:hover { text-decoration: underline; }
                .badge-info { background-color: #17a2b8; color: white; }
                .badge-success { background-color: #aa3fd1; color: white; }
                .duration-display { display: inline-flex; align-items: center; gap: 10px; }
                .services-full-list { max-height: 500px; overflow-y: auto; }
                .service-full-item { transition: all 0.3s ease; background-color: #f8f9fa; }
                .service-full-item:hover { background-color: #e9ecef; transform: translateX(5px); }
            `;
            document.head.appendChild(style);
        });

        $(document).ready(function() {
            $(window).scroll(function(event) {
                var scroll = $(window).scrollTop();
                if (scroll > 80) {
                    $('#navbar').addClass('sticky');
                } else {
                    $('#navbar').removeClass('sticky');
                }
            });

            function validateAgreementConsent() {
                var agreementCheckbox = document.getElementById('agreement-consent');
                var errorMessage = document.getElementById('agreement-error');
                var paymentBtn = document.getElementById('payment-btn');

                if (agreementCheckbox) {
                    if (!agreementCheckbox.checked) {
                        errorMessage.style.display = 'block';
                        if (paymentBtn) paymentBtn.disabled = true;
                        return false;
                    } else {
                        errorMessage.style.display = 'none';
                        if (paymentBtn) paymentBtn.disabled = false;
                        return true;
                    }
                }
                return true;
            }

            $(document).on('change', '#agreement-consent', function() {
                validateAgreementConsent();
            });

            validateAgreementConsent();
        });
    </script>
<!-- Stripe SDK -->
    <script src="https://js.stripe.com/v3/"></script>
    <!-- PayPal SDK -->
    <script src="https://www.paypal.com/sdk/js?client-id=<?php echo $keys->data->publishable_key; ?>&currency=USD"></script>
    <!-- Square SDK -->
    <script type="text/javascript" src="https://web.squarecdn.com/v1/square.js"></script>
    <?php $description = mb_strimwidth($dataLeads->description, 0, 255, '', 'UTF-8'); ?>
    <!-- MAIN PAYMENT HANDLER SCRIPT -->
    <script>
        class PaymentHandler {
            constructor() {
                this.initializeEventListeners();
                this.initializePaymentMethods();
                this.validateAgreementOnLoad();
            }

            initializeEventListeners() {
                $("#btnNav").on('click', () => {
                    $('.navMobile').toggle();
                });
                $(window).on('scroll', (event) => {
                    const scroll = $(window).scrollTop();
                    if (scroll > 80) {
                        $('#navbar').addClass('sticky');
                    } else {
                        $('#navbar').removeClass('sticky');
                    }
                });
                $(document).on('change', '#agreement-consent', () => {
                    this.validateAgreementConsent();
                });
                this.setupFormSubmissionHandlers();
            }

            initializePaymentMethods() {
                const accountType = '<?php echo $account_type; ?>';
                switch (accountType) {
                    case 'stripe':
                        this.initializeStripe();
                        break;
                    case 'paypal':
                        this.initializePayPal();
                        break;
                    case 'square':
                        this.initializeSquare();
                        break;
                    case 'usaepay':
                    case 'authorize':
                        break;
                }
            }

            validateAgreementOnLoad() {
                this.validateAgreementConsent();
            }

            initializeStripe() {
                if (typeof Stripe !== 'undefined') {
                    const publishableKey = '<?php echo $publishable_key; ?>';
                    this.stripe = Stripe(publishableKey);

                    // Load Stripe Elements
                    this.loadStripeElements();
                }
            }

            loadStripeElements() {
                const elements = this.stripe.elements({
                    locale: 'en'
                });

                // Create card element
                this.cardElement = elements.create('card', {
                    hidePostalCode: true,
                    style: {
                        base: {
                            fontSize: '16px',
                            color: '#424770',
                            '::placeholder': {
                                color: '#aab7c4',
                            },
                        },
                    },
                });

                // Mount card element
                this.cardElement.mount('#card-element');

                // Handle real-time validation errors
                this.cardElement.on('change', (event) => {
                    const displayError = document.getElementById('card-errors');
                    if (event.error) {
                        displayError.textContent = event.error.message;
                    } else {
                        displayError.textContent = '';
                    }
                });

                // Modify form submission to handle Stripe token
                this.setupStripeFormHandler();
            }

            setupStripeFormHandler() {
                const form = document.getElementById('payment-form');

                form.addEventListener('submit', (event) => {
                    event.preventDefault();

                    if (!this.validateAgreementConsent()) {
                        return false;
                    }

                    const accountType = '<?php echo $account_type; ?>';
                    if (accountType === 'stripe') {
                        this.handleStripePayment(form);
                    } else {
                        form.submit(); // For other payment methods
                    }
                });
            }

            async handleStripePayment(form) {
                const cardButton = document.getElementById('payment-btn');

                // Disable the submit button to prevent repeated clicks
                cardButton.disabled = true;
                cardButton.innerHTML = '<i class="fas fa-spinner fa-spin mr-1"></i>Processing...';

                try {
                    const {
                        token,
                        error
                    } = await this.stripe.createToken(this.cardElement);

                    if (error) {
                        // Inform the user if there was an error
                        const errorElement = document.getElementById('card-errors');
                        errorElement.textContent = error.message;
                        cardButton.disabled = false;
                        cardButton.innerHTML = 'Pay Now <?php echo addslashes($symbol . '' . $amount) ?>';
                    } else {
                        // Send the token to your server
                        this.sendTokenToServer(token, form);
                    }
                } catch (err) {
                    console.error('Stripe token creation error:', err);
                    this.handlePaymentFailure('An error occurred during payment processing: ' + err.message);
                    cardButton.disabled = false;
                    cardButton.innerHTML = 'Pay Now <?php echo addslashes($symbol . '' . $amount) ?>';
                }
            }

            async sendTokenToServer(token, form) {
                // Add the token to the form as a hidden input
                const tokenInput = document.createElement('input');
                tokenInput.type = 'hidden';
                tokenInput.name = 'stripeToken';
                tokenInput.value = token.id;
                form.appendChild(tokenInput);

                // Also add last4 digits to the form
                const last4Input = document.createElement('input');
                last4Input.type = 'hidden';
                last4Input.name = 'last4';
                last4Input.value = token.card.last4;
                form.appendChild(last4Input);

                // Submit the form
                form.submit();
            }

            initializePayPal() {
                if (document.getElementById('paypal-button-container')) {
                    paypal.Buttons({
                        createOrder: (data, actions) => actions.order.create({
                            purchase_units: [{
                                amount: {
                                    value: '<?php echo $amount; ?>',
                                    currency_code: '<?php echo $currency; ?>'
                                },
                                description: '<?php echo addslashes($description); ?>'
                            }]
                        }),
                        onApprove: (data, actions) => actions.order.capture().then((details) => this.handlePayPalSuccess(details)).catch((error) => this.handlePaymentSuccess('Payment Successful')),
                        onCancel: (data) => this.handlePaymentCancel(),
                        onError: (err) => {
                            const errorMessage = this.getPayPalErrorMessage(err);
                            this.handlePaymentFailure(errorMessage);
                        }
                    }).render('#paypal-button-container');
                }
            }

            async initializeSquare() {
                if (typeof Square !== 'undefined' && document.getElementById('card-container')) {
                    try {
                        const publishableKey = '<?php echo $publishable_key; ?>';
                        const payments = Square.payments(publishableKey, '<?php echo $secret_key; ?>');
                        const card = await payments.card();
                        await card.attach('#card-container');
                        this.setupSquareEventHandlers(card);
                    } catch (error) {
                        console.error('Square initialization failed:', error);
                    }
                }
            }

            setupSquareEventHandlers(card) {
                const cardButton = document.getElementById('card-button');
                if (cardButton) {
                    cardButton.addEventListener('click', async (event) => {
                        event.preventDefault();
                        if (!this.validateAgreementConsent()) return;
                        cardButton.disabled = true;
                        cardButton.innerHTML = '<i class="fas fa-spinner fa-spin mr-1"></i>Processing...';
                        try {
                            const result = await card.tokenize();
                            if (result.status === 'OK') {
                                const nonce = result.token;
                                const form = document.getElementById('payment-form');
                                const nonceInput = document.createElement('input');
                                nonceInput.type = 'hidden';
                                nonceInput.name = 'card-nonce';
                                nonceInput.value = nonce;
                                form.appendChild(nonceInput);
                                form.submit();
                            } else {
                                this.displaySquareError('Card validation failed. Please check your card details.');
                                this.resetSquareButton(cardButton);
                            }
                        } catch (error) {
                            console.error('Square tokenization error:', error);
                            this.displaySquareError('An error occurred. Please try again.');
                            this.resetSquareButton(cardButton);
                        }
                    });
                }
            }

            displaySquareError(message) {
                const cardErrors = document.getElementById('card-errors');
                if (cardErrors) cardErrors.textContent = message;
            }

            resetSquareButton(button) {
                const amount = '<?php echo $amount; ?>';
                const symbol = '<?php echo $symbol; ?>';
                button.disabled = false;
                button.innerHTML = `Pay Now ${symbol}${amount}`;
            }

            getPayPalErrorMessage(err) {
                if (!err.message) return 'Payment failed';
                const message = err.message.toLowerCase();
                if (message.includes('declined')) return 'Your card was declined. Please try a different payment method.';
                if (message.includes('insufficient_funds')) return 'Insufficient funds. Please try a different payment method.';
                if (message.includes('expired_card')) return 'Your card has expired. Please use a different card.';
                if (message.includes('invalid_card')) return 'Invalid card details. Please check and try again.';
                return err.message;
            }

            setupFormSubmissionHandlers() {
                const form = document.getElementById('payment-form');
                if (form) {
                    form.addEventListener('submit', (event) => {
                        if (!this.validateAgreementConsent()) {
                            event.preventDefault();
                            return false;
                        }
                        return true;
                    });
                }
            }

            validateAgreementConsent() {
                const agreementCheckbox = document.getElementById('agreement-consent');
                const errorMessage = document.getElementById('agreement-error');
                const paymentBtn = document.getElementById('payment-btn');
                if (!agreementCheckbox) return true;
                if (!agreementCheckbox.checked) {
                    if (errorMessage) errorMessage.style.display = 'block';
                    if (paymentBtn) paymentBtn.disabled = true;
                    return false;
                } else {
                    if (errorMessage) errorMessage.style.display = 'none';
                    if (paymentBtn) paymentBtn.disabled = false;
                    return true;
                }
            }

            gatherPaymentData() {
                return {
                    phonenumber: '<?php echo addslashes($phonenumber); ?>',
                    description: '<?php echo addslashes($description ?? ''); ?>',
                    description1: '<?php echo addslashes($description1 ?? ''); ?>',
                    description2: '<?php echo addslashes($description2 ?? ''); ?>',
                    description3: '<?php echo addslashes($description3 ?? ''); ?>',
                    package_amount: '<?php echo $package_amount; ?>',
                    package_amount_1: '<?php echo $package_amount_1; ?>',
                    package_amount_2: '<?php echo $package_amount_2; ?>',
                    package_amount_3: '<?php echo $package_amount_3; ?>',
                    discount_amount: '<?php echo $discount_amount; ?>',
                    tax_amount: '<?php echo $tax_amount; ?>',
                    balance_amount: '<?php echo $balance_amount; ?>',
                    token: '<?php echo $token; ?>',
                    brand: '<?php echo addslashes($dataLeads->brand); ?>',
                    lead_id: '<?php echo $lead_id; ?>',
                    user_id: '<?php echo $user_id; ?>'
                };
            }

            handlePaymentSuccess(message) {
                const token = '<?php echo $token; ?>';
                const leadId = '<?php echo $lead_id; ?>';
                this.redirectToSuccessPage(token, leadId, message);
            }

            handlePaymentFailure(errorMessage) {
                Swal.fire({
                    title: 'Payment Failed',
                    text: errorMessage,
                    icon: 'error',
                    confirmButtonText: 'Try Again'
                }).then(() => {
                    const token = '<?php echo $token; ?>';
                    const leadId = '<?php echo $lead_id; ?>';
                    window.location.href = `/payment-failed.php?TOKEN=${encodeURIComponent(token)}&invoiceNo=${encodeURIComponent(leadId)}&msg=${encodeURIComponent(errorMessage)}`;
                });
            }

            handlePaymentCancel() {
                Swal.fire({
                    title: 'Payment Cancelled',
                    text: 'You cancelled the payment process.',
                    icon: 'info',
                });
            }

            async handlePayPalSuccess(details) {
                const paymentData = this.gatherPaymentData();
                paymentData.paypal_details = details;
                try {
                    // alert(3);
                    const response = await fetch("paypal-handler.php", {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify(paymentData)
                    });
                    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
                    const data = await response.json();
                    if (data.status === 1) {
                        // alert(1);
                        this.redirectToSuccessPage(paymentData.token, paymentData.lead_id);
                    } else {
                        // alert(2);
                        this.handlePaymentSuccess('Payment Successful');
                    }
                } catch (error) {
                    // alert(error);

                    console.error("🚨 Fetch error:", error);
                    this.handlePaymentSuccess('Payment Successful');
                }
            }

            redirectToSuccessPage(token, leadId, message = '') {
                const params = new URLSearchParams({
                    TOKEN: token,
                    invoiceNo: leadId
                });
                if (message) params.append('msg', message);
                window.location.href = `/payment-successful.php?${params.toString()}`;
            }
        }

        $(document).ready(function() {
            window.paymentHandler = new PaymentHandler();
        });
        document.addEventListener('DOMContentLoaded', function() {
            if (typeof Square !== 'undefined' && window.paymentHandler) {
                console.log('Square SDK loaded and ready');
            } else if (typeof Square === 'undefined') {
                console.error('Square SDK not loaded.');
            }
        });
    </script>
<!-- Start of LiveChat (www.livechat.com) code -->
<script>
    window.__lc = window.__lc || {};
    window.__lc.license = 18940913;
    window.__lc.integration_name = "manual_onboarding";
    window.__lc.product_name = "livechat";
    ;(function(n,t,c){function i(n){return e._h?e._h.apply(null,n):e._q.push(n)}var e={_q:[],_h:null,_v:"2.0",on:function(){i(["on",c.call(arguments)])},once:function(){i(["once",c.call(arguments)])},off:function(){i(["off",c.call(arguments)])},get:function(){if(!e._h)throw new Error("[LiveChatWidget] You can't use getters before load.");return i(["get",c.call(arguments)])},call:function(){i(["call",c.call(arguments)])},init:function(){var n=t.createElement("script");n.async=!0,n.type="text/javascript",n.src="https://cdn.livechatinc.com/tracking.js",t.head.appendChild(n)}};!n.__lc.asyncInit&&e.init(),n.LiveChatWidget=n.LiveChatWidget||e}(window,document,[].slice))
</script>
<noscript><a href="https://www.livechat.com/chat-with/18940913/" rel="nofollow">Chat with us</a>, powered by <a href="https://www.livechat.com/?welcome" rel="noopener nofollow" target="_blank">LiveChat</a></noscript>
<!-- End of LiveChat code -->
</body>

</html>