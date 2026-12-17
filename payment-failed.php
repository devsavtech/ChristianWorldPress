<?php
date_default_timezone_set("America/Chicago");  
$phpSelf = filter_input(INPUT_SERVER, 'PHP_SELF', FILTER_SANITIZE_URL);

// Redirect if no token
if(!isset($_REQUEST['TOKEN'])){
	header('location:/');
	exit();
}
$token=$_REQUEST['TOKEN'];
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
$dataLeads=json_decode($response);

if ($response=="") {
	header('location:/');
	exit();
}
    
$lead_id = $dataLeads->id;
$user_id = $dataLeads->user_id;
$fname = $dataLeads->fname;
$lname = $dataLeads->lname;
$phonenumber = $dataLeads->phonenumber;
$email = $dataLeads->email;
$address = $dataLeads->address;
$amount = $dataLeads->amount;
$currency = $dataLeads->currency;

// Get error message from URL parameter if available
$error_message = isset($_REQUEST['msg']) ? urldecode($_REQUEST['msg']) : 'Your payment could not be processed at this time.';

if($currency == "USD"){
    $symbol = "$";
}
elseif($currency == "GBP"){
    $symbol = "£";
}
elseif($currency == "AUD"){
    $symbol = "A$";
}
elseif($currency == "CAD"){
    $symbol = "C$";
}
elseif($currency == "EUR"){
    $symbol = "€";
}
?>
<!DOCTYPE html>
<html lang="en-US">
<head>
<?php 
if (isset($_SERVER['HTTPS'])) {
	$requesMet = "https";
}else{
	$requesMet = "http";
}
?>
<base href="<?php echo $requesMet.'://'.$_SERVER['HTTP_HOST'].'/' ?>">
<title>Payment Failed || Christian World Press</title>
<meta name="description" content="Payment failed for Christian World Press"> 
<link rel="icon" type="image/png" href="favicon/favicon-32x32.png">
<link rel="icon" type="image/x-icon" href="favicon/favicon-32x32.png">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&display=swap" rel="stylesheet">
<?php include_once('includes/styles.php');?>
   
<style>
    body {
        font-family: "DM Sans", sans-serif;
        font-optical-sizing: auto;
        font-style: normal;
        background-color: #f8f9fa;
        color: #333;
    }
    .account-alert {
        border-radius: 5px;
        padding: 15px;
        margin-bottom: 30px;
    }
    .page-header {
        text-align: center;
        margin: 40px 0;
    }
    .page-title {
        font-size: 2.2rem;
        font-weight: 600;
        margin-bottom: 10px;
        color: #e74c3c;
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
    .failed-card {
        background-color: white;
        border-radius: 8px;
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
        padding: 35px;
        margin-bottom: 30px;
    }
    .card-header {
        border-bottom: 1px solid #eee;
        padding-bottom: 15px;
        margin-bottom: 20px;
        background-color: #fff1f0;
        padding: 15px;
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
    .reviewer-company {
        font-size: 0.8rem;
        color: #777;
    }
    .failed-icon {
        font-size: 60px;
        color: #e74c3c;
        margin-bottom: 20px;
    }
    .error-message {
        font-size: 1.3rem;
        line-height: 1.6;
        color: #e74c3c;
        margin-bottom: 25px;
        padding: 15px;
        background-color: #fff1f0;
        border-radius: 8px;
        border-left: 4px solid #e74c3c;
        text-transform: capitalize;
    }
    .help-message {
        font-size: 1.1rem;
        line-height: 1.6;
        color: #444;
        margin-bottom: 25px;
    }
    .contact-info {
        background-color: #f9f9f9;
        border-radius: 8px;
        padding: 20px;
        margin-top: 30px;
    }
    .contact-info h4 {
        color: #333;
        margin-bottom: 15px;
        font-weight: 600;
    }
    .contact-method {
        display: flex;
        align-items: center;
        margin-bottom: 15px;
    }
    .contact-icon {
        font-size: 20px;
        color: #3498db;
        margin-right: 15px;
        width: 30px;
        text-align: center;
    }
    .contact-details {
        flex: 1;
    }
    .contact-label {
        font-weight: 500;
        color: #555;
        margin-bottom: 3px;
    }
    .contact-value {
        font-weight: 600;
        color: #333;
    }
    .contact-value a {
        color: #000;
        text-decoration: none;
    }
    .contact-value a:hover {
        text-decoration: underline;
    }
    .btn-retry {
        background-color: #3498db;
        color: white;
        border: none;
        padding: 12px 25px;
        border-radius: 4px;
        font-weight: 600;
        margin-top: 25px;
        display: inline-block;
        text-decoration: none;
    }
    .btn-retry:hover {
        background-color: #2980b9;
        color: white;
        text-decoration: none;
    }
    .btn-home {
        background-color: #7f8c8d;
        color: white;
        border: none;
        padding: 12px 25px;
        border-radius: 4px;
        font-weight: 600;
        margin-top: 25px;
        margin-left: 10px;
        display: inline-block;
        text-decoration: none;
    }
    .btn-home:hover {
        background-color: #6c7a7a;
        color: white;
        text-decoration: none;
    }
    .common-issues {
        margin-top: 30px;
        background-color: #f9f9f9;
        border-radius: 8px;
        padding: 20px;
    }
    .common-issues h4 {
        color: #333;
        margin-bottom: 15px;
        font-weight: 600;
    }
    .issue-item {
        margin-bottom: 10px;
        padding-bottom: 10px;
        border-bottom: 1px solid #eee;
    }
    .issue-item:last-child {
        border-bottom: none;
        margin-bottom: 0;
        padding-bottom: 0;
    }
    .issue-title {
        font-weight: 600;
        color: #333;
        margin-bottom: 5px;
    }
    .issue-solution {
        color: #555;
    }
    .logoa {
        width: 15%;
    }
    .desk-hide {
        display: none;
    }
    @media (max-width: 768px) {
        .review-section {
            margin-top: 30px;
        }
        .mob-hide {
            display: none !important;
        }
        .logoa {
            width: 47%;
        }
        .desk-hide {
            display: block;
        }
        .page-description {
            padding: 0% 6%;
        }
        .failed-card {
            padding: 20px;
        }
        .btn-retry, .btn-home {
            display: block;
            width: 100%;
            margin-left: 0;
            margin-top: 10px;
        }
    }
</style>
</head>
<body>

<div class="container">
    <!-- Logo Header -->
    <div class="account-alert">
        <div class="text-center">
           <img class="img-fluid logoa" src="img/logo.png" alt="Christian World Press">
        </div>
    </div>

    <!-- Page Header -->
    <div class="page-header">
        <h1 class="page-title">Payment Failed</h1>
        <h2 class="page-subtitle">We couldn't process your payment, <span style="text-transform: capitalize;"><?php echo $fname; ?></span></h2>
        <p class="page-description">We encountered an issue while processing your payment. Please review the error details below and try again.</p>
    </div>

    <div class="row justify-content-center">
        <div class="col-md-10">
            <div class="failed-card">
                <!-- Error Message -->
                    <?php if (isset($_REQUEST['msg'])): ?>
                        <div class="error-message">
                            <strong>Error:</strong> <?= htmlspecialchars($_REQUEST['msg']) ?>
                        </div>
                    <?php endif; ?>

                <!-- Help Message -->
                <div class="help-message">
                    <p>Don't worry, this is a common issue that can be easily resolved. Your payment has not been processed, and no charges have been made to your account.</p>

                    
                </div>

                <!-- Common Issues -->
                <div class="common-issues">
                    <h4>Common Payment Issues</h4>
                    
                    <div class="issue-item">
                        <div class="issue-title">Incorrect Card Information</div>
                        <div class="issue-solution">Double-check your card number, expiration date, and CVV code.</div>
                    </div>
                    
                    <div class="issue-item">
                        <div class="issue-title">Insufficient Funds</div>
                        <div class="issue-solution">Ensure your card has enough available balance to cover the transaction.</div>
                    </div>
                    
                    <div class="issue-item">
                        <div class="issue-title">Address Verification Failed</div>
<div class="issue-solution">The billing address or ZIP code provided does not match the one on file with the card issuer. Please ensure the information is entered exactly as it appears on your card statement.</div>
                    </div>
                    
                    <div class="issue-item">
                        <div class="issue-title">Bank Verification Required</div>
                        <div class="issue-solution">Your bank may require additional verification for security purposes.</div>
                    </div>
                </div>

                <!-- Contact Information -->
                <div class="contact-info">
                    <h4>Need Help?</h4>
                    
                    <div class="contact-method">
                        <div class="contact-icon">
                            <i class="fas fa-envelope"></i>
                        </div>
                        <div class="contact-details">
                            <div class="contact-label">Email Us</div>
                            <div class="contact-value"><a href="mailto:authorrelations@christianworldpress.com">authorrelations@christianworldpress.com</a></div>
                        </div>
                    </div>
                    
                    <div class="contact-method">
                        <div class="contact-icon">
                            <i class="fas fa-phone-alt"></i>
                        </div>
                        <div class="contact-details">
                            <div class="contact-label">Call Us</div>
                            <div class="contact-value"><a href="tel:+19453378235">(945) 337-8235</a></div>
                        </div>
                    </div>
                    
                    <div class="contact-method">
                        <div class="contact-icon">
                            <i class="fas fa-comment"></i>
                        </div>
                        <div class="contact-details" onclick="toggleLiveChat()" style="cursor:pointer">
                            <div class="contact-label">Live Chat</div>
                            <div class="contact-value">Available Monday-Friday, 9am-5pm EST</div>
                        </div>
                    </div>
                </div>

                <div class="text-center">
                    <a href="/securitypayment.php?TOKEN=<?php echo urlencode($token); ?>" class="btn btn-retry">Try Again</a>
                    <a href="/" class="btn btn-home">Return to Homepage</a>
                </div>
            </div>
        </div>
    </div>
</div>

<!-- Bootstrap JS Bundle with Popper -->
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0-alpha1/dist/js/bootstrap.bundle.min.js"></script>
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
<script>
let isLiveChatOpen = false;

function toggleLiveChat() {
    if (isLiveChatOpen) {
        LiveChatWidget.call('minimize'); // Hides the chat widget
    } else {
        LiveChatWidget.call('maximize'); // Opens the chat widget
    }
    isLiveChatOpen = !isLiveChatOpen;
}

// Ensure widget is minimized by default once it's loaded
window.addEventListener('load', function () {
    LiveChatWidget.on('ready', function () {
        LiveChatWidget.call('minimize');
        isLiveChatOpen = false;
    });
});
</script>
</body>
</html>
