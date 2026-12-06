# Generates the separate HTML page files. Each page loads shared CSS/JS and registers its own page key.
import os
titles = {}
pages = {
 'products':'products','add-product':'products','edit-product':'products','media-center':'products','inventory':'inventory','fulfilment':'inventory',
 'brand-management':'settings','opportunity-center':'marketing','assortment-growth':'marketing',
 'orders':'orders','order-details':'orders','return-orders':'orders','reviews':'orders',
 'campaigns':'marketing','promotions':'marketing','flash-deals':'marketing','coins-discount':'marketing','marketing-programs':'marketing','marketing-overview':'marketing','ads-performance':'marketing',
 'business-advisor':'marketing','account-health':'marketing','academy':'marketing','store-decoration':'marketing','store-settings':'marketing',
 'earnings':'finance','seller-finance':'finance','payouts':'finance','shared-wallet':'finance','commission':'finance',
 'settings':'settings','seller-profile':'settings','business-information':'settings','account-settings':'settings','bank-account':'settings','warehouse':'settings','delivery-service':'settings','shipping-provider':'settings','invoice-settings':'settings','user-management':'settings','role-management':'settings','quick-replies':'settings','auto-replies':'settings','chat-notifications':'settings','chat-keyword-tags':'settings','notification-settings':'settings','intellectual-property':'settings'}
# inventory.js also needs crud (in app.js); products pages need products.js
tmpl = '''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title} - ProgCrafter</title>
<link rel="icon" href="{r}assets/images/logo/progcrafter-logo.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Caveat:wght@400;600&family=Cormorant+Garamond:wght@600;700&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="{r}css/style.css">
<link rel="stylesheet" href="{r}css/dashboard.css">
<link rel="stylesheet" href="{r}css/components.css">
<link rel="stylesheet" href="{r}css/responsive.css">
</head>
<body data-root="{root}" data-page="{key}">
<div id="app"></div>
<noscript>ProgCrafter requires JavaScript.</noscript>
<script src="{r}js/mock-data.js"></script>
<script src="{r}js/app.js"></script>
<script src="{r}js/navigation.js"></script>
<script src="{r}js/{mod}.js"></script>
</body>
</html>
'''
def titleof(k): return k.replace('-',' ').title()
def write(path, key, mod, root):
    open(path,'w').write(tmpl.format(title=titleof(key), r=root, root=root, key=key, mod=mod))
os.makedirs('pages', exist_ok=True)
write('index.html','index','dashboard','')
for k,m in pages.items(): write(f'pages/{k}.html', k, m, '../')
print(len(pages)+1,'html files')
