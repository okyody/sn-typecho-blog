<?php if (!defined('__TYPECHO_ROOT_DIR__')) exit; ?>
<aside class="sidebar">
    <section class="card author-card">
        <?php if ($this->options->avatarUrl): ?>
            <img class="avatar" src="<?php $this->options->avatarUrl(); ?>" alt="<?php $this->options->title(); ?>">
        <?php else: ?>
            <div class="avatar avatar-fallback"><?php echo htmlspecialchars($this->options->logoText ?: 'S', ENT_QUOTES, 'UTF-8'); ?></div>
        <?php endif; ?>
        <h2><?php $this->options->title(); ?></h2>
        <p><?php echo htmlspecialchars($this->options->authorBio ?: '喜欢把想法做成可运行的东西。', ENT_QUOTES, 'UTF-8'); ?></p>
    </section>

    <?php if (empty($this->options->sidebarBlock) || in_array('ShowRecentPosts', $this->options->sidebarBlock)): ?>
        <section class="card side-card">
            <h3>最新文章</h3>
            <ul class="link-list">
                <?php $this->widget('Widget_Contents_Post_Recent')->to($recentPosts); ?>
                <?php while ($recentPosts->next()): ?>
                    <li><a href="<?php $recentPosts->permalink(); ?>"><?php $recentPosts->title(); ?></a></li>
                <?php endwhile; ?>
            </ul>
        </section>
    <?php endif; ?>

    <?php if (empty($this->options->sidebarBlock) || in_array('ShowCategory', $this->options->sidebarBlock)): ?>
        <section class="card side-card">
            <h3>分类</h3>
            <ul class="link-list">
                <?php $this->widget('Widget_Metas_Category_List')->to($categories); ?>
                <?php while ($categories->next()): ?>
                    <li><a href="<?php $categories->permalink(); ?>"><?php $categories->name(); ?></a><span><?php $categories->count(); ?></span></li>
                <?php endwhile; ?>
            </ul>
        </section>
    <?php endif; ?>

    <?php if (empty($this->options->sidebarBlock) || in_array('ShowTags', $this->options->sidebarBlock)): ?>
        <section class="card side-card">
            <h3>标签</h3>
            <div class="tag-cloud">
                <?php $this->widget('Widget_Metas_Tag_Cloud', 'ignoreZeroCount=1&limit=30')->to($tags); ?>
                <?php while ($tags->next()): ?>
                    <a href="<?php $tags->permalink(); ?>"><?php $tags->name(); ?></a>
                <?php endwhile; ?>
            </div>
        </section>
    <?php endif; ?>

    <?php if (empty($this->options->sidebarBlock) || in_array('ShowArchive', $this->options->sidebarBlock)): ?>
        <section class="card side-card">
            <h3>归档</h3>
            <ul class="link-list">
                <?php $this->widget('Widget_Contents_Post_Date', 'type=month&format=Y 年 m 月')->to($archives); ?>
                <?php while ($archives->next()): ?>
                    <li><a href="<?php $archives->permalink(); ?>"><?php $archives->date(); ?></a><span><?php $archives->count(); ?></span></li>
                <?php endwhile; ?>
            </ul>
        </section>
    <?php endif; ?>
</aside>
