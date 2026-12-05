<?php if (!defined('__TYPECHO_ROOT_DIR__')) exit; ?>
<?php $this->need('header.php'); ?>

<main class="layout">
    <article class="content">
        <section class="card article-card">
            <?php if (isset($this->fields->cover) && $this->fields->cover): ?>
                <img class="article-cover" src="<?php $this->fields->cover(); ?>" alt="<?php $this->title(); ?>" decoding="async">
            <?php endif; ?>
            <div class="post-meta">
                <time datetime="<?php $this->date('c'); ?>"><?php $this->date('Y-m-d'); ?></time>
                <span><?php $this->category(', '); ?></span>
                <span><?php $this->commentsNum('暂无评论', '1 条评论', '%d 条评论'); ?></span>
                <span>约 <?php echo sn_reading_time($this->text); ?> 分钟</span>
            </div>
            <h1><?php $this->title(); ?></h1>
            <div class="article-body">
                <?php $this->content(); ?>
            </div>
            <div class="article-tags">
                <?php $this->tags(' ', true, ''); ?>
            </div>
            <nav class="post-nav" aria-label="文章导航">
                <span>上一篇：<?php $this->thePrev('%s', '没有了'); ?></span>
                <span>下一篇：<?php $this->theNext('%s', '没有了'); ?></span>
            </nav>
        </section>

        <?php $this->need('comments.php'); ?>
    </article>

    <?php $this->need('sidebar.php'); ?>
</main>

<?php $this->need('footer.php'); ?>
