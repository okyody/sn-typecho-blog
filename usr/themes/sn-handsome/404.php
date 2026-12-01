<?php if (!defined('__TYPECHO_ROOT_DIR__')) exit; ?>
<?php $this->need('header.php'); ?>

<main class="layout single">
    <section class="card empty-card">
        <p class="eyebrow">404</p>
        <h1>页面没有找到</h1>
        <p>你要访问的内容可能已移动，或者链接写错了。</p>
        <a class="read-more" href="<?php $this->options->siteUrl(); ?>">回到首页</a>
    </section>
</main>

<?php $this->need('footer.php'); ?>
