<?php if (!defined('__TYPECHO_ROOT_DIR__')) exit; ?>
<section class="card comments-card" id="comments">
    <?php $this->comments()->to($comments); ?>
    <h2><?php $this->commentsNum('暂无评论', '1 条评论', '%d 条评论'); ?></h2>

    <?php if ($comments->have()): ?>
        <?php $comments->listComments(); ?>
        <nav class="pagination" aria-label="评论分页">
            <?php $comments->pageNav('上一页', '下一页', 2, '...', array('wrapTag' => 'div', 'wrapClass' => 'page-nav', 'itemTag' => 'span', 'textTag' => 'a', 'currentClass' => 'current', 'prevClass' => 'prev', 'nextClass' => 'next')); ?>
        </nav>
    <?php endif; ?>

    <?php if ($this->allow('comment')): ?>
        <div id="<?php $this->respondId(); ?>" class="respond">
            <h3>发表评论</h3>
            <form method="post" action="<?php $this->commentUrl(); ?>" id="comment-form" role="form">
                <?php if ($this->user->hasLogin()): ?>
                    <p>已登录为 <a href="<?php $this->options->profileUrl(); ?>"><?php $this->user->screenName(); ?></a>，<a href="<?php $this->options->logoutUrl(); ?>">退出</a></p>
                <?php else: ?>
                    <div class="form-grid">
                        <label>昵称<input type="text" name="author" value="<?php $this->remember('author'); ?>" required></label>
                        <label>邮箱<input type="email" name="mail" value="<?php $this->remember('mail'); ?>" required></label>
                        <label>网址<input type="url" name="url" value="<?php $this->remember('url'); ?>"></label>
                    </div>
                <?php endif; ?>
                <label class="form-full">评论内容<textarea name="text" rows="5" required><?php $this->remember('text'); ?></textarea></label>
                <button type="submit">提交评论</button>
            </form>
        </div>
    <?php else: ?>
        <p>评论已关闭。</p>
    <?php endif; ?>
</section>
