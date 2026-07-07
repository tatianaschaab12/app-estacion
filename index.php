<?php
require_once 'env.php';
$url = isset($_GET["url"]) ? $_GET["url"] : "landing";
$partes = explode("/", $url);
$vista = $partes[0];
include "views/" . $vista . ".php";
