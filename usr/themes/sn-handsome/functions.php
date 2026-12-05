<?php
if (!defined('__TYPECHO_ROOT_DIR__')) exit;

function themeConfig($form)
{
    $logoText = new Typecho_Widget_Helper_Form_Element_Text('logoText', null, 'S', _t('Logo 文字'), _t('显示在站点标题左侧的短文字，建议 1-2 个字符。'));
    $form->addInput($logoText);

    $heroTitle = new Typecho_Widget_Helper_Form_Element_Text('heroTitle', null, '记录学习、工具与想法', _t('首页主标题'), _t('显示在首页顶部卡片中的标题。'));
    $form->addInput($heroTitle);

    $heroSubtitle = new Typecho_Widget_Helper_Form_Element_Textarea('heroSubtitle', null, '这里收集模型训练、开发工具、视频创作和日常折腾的笔记。', _t('首页副标题'), _t('显示在首页主标题下方。'));
    $form->addInput($heroSubtitle);

    $avatarUrl = new Typecho_Widget_Helper_Form_Element_Text('avatarUrl', null, null, _t('头像地址'), _t('可选。填写图片 URL 后会显示在侧边栏作者卡片中。'));
    $form->addInput($avatarUrl);

    $authorBio = new Typecho_Widget_Helper_Form_Element_Textarea('authorBio', null, '喜欢把想法做成可运行的东西。', _t('作者简介'), _t('显示在侧边栏作者卡片中。'));
    $form->addInput($authorBio);

    $sidebarBlock = new Typecho_Widget_Helper_Form_Element_Checkbox('sidebarBlock',
        array(
            'ShowRecentPosts' => _t('显示最新文章'),
            'ShowCategory' => _t('显示分类'),
            'ShowTags' => _t('显示标签云'),
            'ShowArchive' => _t('显示归档')
        ),
        array('ShowRecentPosts', 'ShowCategory', 'ShowTags', 'ShowArchive'),
        _t('侧边栏模块')
    );
    $form->addInput($sidebarBlock->multiMode());

    $footerText = new Typecho_Widget_Helper_Form_Element_Text('footerText', null, '© Sn. 保持好奇，持续构建。', _t('页脚文字'), _t('显示在页面底部。'));
    $form->addInput($footerText);
}

function themeFields($layout)
{
    $cover = new Typecho_Widget_Helper_Form_Element_Text('cover', null, null, _t('文章头图'), _t('填写图片 URL 后，会显示在文章列表和文章页顶部。'));
    $layout->addItem($cover);

    $summary = new Typecho_Widget_Helper_Form_Element_Textarea('summary', null, null, _t('摘要'), _t('可选。用于记录文章摘要，主题会在需要时读取。'));
    $layout->addItem($summary);
}


function sn_reading_time($text)
{
    $plain = trim(strip_tags((string) $text));
    $length = function_exists('mb_strlen') ? mb_strlen($plain, 'UTF-8') : strlen($plain);
    return max(1, (int) ceil($length / 450));
}

function sn_meta_description($archive)
{
    if (isset($archive->fields->summary) && $archive->fields->summary) {
        return trim(strip_tags((string) $archive->fields->summary));
    }
    if (method_exists($archive, 'is') && ($archive->is('post') || $archive->is('page')) && method_exists($archive, 'excerpt')) {
        ob_start();
        $archive->excerpt(120, '...');
        $text = trim(strip_tags(ob_get_clean()));
        if ($text !== '') return $text;
    }
    return '';
}
