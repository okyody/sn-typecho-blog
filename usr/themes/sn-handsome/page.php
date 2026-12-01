<?php if (!defined('__TYPECHO_ROOT_DIR__')) exit; ?>
<?php $this->need('header.php'); ?>

<main class="layout">
    <article class="content">
        <section class="card article-card">
            <h1><?php $this->title(); ?></h1>
            <div class="article-body">
                <?php $this->content(); ?>
            </div>
        </section>
        <?php $this->need('comments.php'); ?>
    </article>
    <?php $this->need('sidebar.php'); ?>
</main>

<?php $this->need('footer.php'); ?>
