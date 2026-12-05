<?php if (!defined('__TYPECHO_ROOT_DIR__')) exit; ?>
<!doctype html>
<html lang="zh-CN">
<head>
    <meta charset="<?php $this->options->charset(); ?>">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title><?php $this->archiveTitle(array(
        'category' => _t('分类 %s 下的文章'),
        'search' => _t('包含关键字 %s 的文章'),
        'tag' => _t('标签 %s 下的文章'),
        'author' => _t('%s 发布的文章')
    ), '', ' - '); ?><?php $this->options->title(); ?></title>
    <?php
    $snDescription = sn_meta_description($this);
    if ($snDescription === '') $snDescription = $this->options->description;
    ob_start(); $this->options->siteUrl(); $snCanonical = trim(ob_get_clean());
    if ($this->is('post') || $this->is('page')) { ob_start(); $this->permalink(); $snCanonical = trim(ob_get_clean()); }
    ob_start(); $this->title(); $snTitle = trim(strip_tags(ob_get_clean()));
    ?>
    <meta name="description" content="<?php echo htmlspecialchars($snDescription, ENT_QUOTES, 'UTF-8'); ?>">
    <meta name="theme-color" content="#6474f5">
    <link rel="canonical" href="<?php echo htmlspecialchars($snCanonical, ENT_QUOTES, 'UTF-8'); ?>">
    <meta property="og:type" content="<?php echo $this->is('post') ? 'article' : 'website'; ?>">
    <meta property="og:title" content="<?php $this->archiveTitle(array('category' => _t('分类 %s 下的文章'), 'search' => _t('包含关键字 %s 的文章'), 'tag' => _t('标签 %s 下的文章'), 'author' => _t('%s 发布的文章')), '', ' - '); ?><?php $this->options->title(); ?>">
    <meta property="og:description" content="<?php echo htmlspecialchars($snDescription, ENT_QUOTES, 'UTF-8'); ?>">
    <meta property="og:url" content="<?php echo htmlspecialchars($snCanonical, ENT_QUOTES, 'UTF-8'); ?>">
    <meta name="twitter:card" content="summary_large_image">
    <?php if ($this->is('post')): ?>
    <script type="application/ld+json"><?php echo json_encode(array('@context' => 'https://schema.org', '@type' => 'BlogPosting', 'headline' => $snTitle, 'datePublished' => $this->date('c'), 'author' => array('@type' => 'Person', 'name' => $this->author->screenName), 'mainEntityOfPage' => $snCanonical, 'description' => $snDescription), JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES); ?></script>
    <?php endif; ?>
    <link rel="stylesheet" href="<?php $this->options->themeUrl('style.css'); ?>">
    <?php $this->header(); ?>
</head>
<body>
<header class="site-header">
    <div class="header-inner">
        <a class="brand" href="<?php $this->options->siteUrl(); ?>">
            <span class="brand-mark"><?php echo htmlspecialchars($this->options->logoText ?: 'S', ENT_QUOTES, 'UTF-8'); ?></span>
            <span>
                <strong><?php $this->options->title(); ?></strong>
                <small><?php $this->options->description(); ?></small>
            </span>
        </a>
        <nav class="site-nav" aria-label="主导航">
            <a href="<?php $this->options->siteUrl(); ?>">首页</a>
            <?php $this->widget('Widget_Contents_Page_List')->to($pages); ?>
            <?php while ($pages->next()): ?>
                <a href="<?php $pages->permalink(); ?>"><?php $pages->title(); ?></a>
            <?php endwhile; ?>
            <button class="theme-toggle" type="button" data-theme-toggle aria-label="切换夜间模式">夜间</button>
        </nav>
    </div>
</header>
