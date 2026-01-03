import { JSX } from 'react';

export type TemplateKey =
    | 'medalsocial_infographics'
    | 'medalsocial_carousels'
    | 'medalsocial_leadership'
    | 'medalsocial_human'
    | 'medalsocial_journey'
    | 'medalsocial_memes'
    | 'medalsocial_strategy_map'
    | 'medalsocial_video'
    | 'medalsocial_calendar'
    | 'medalsocial_viral'
    | 'medalsocial_blog'
    | 'medalsocial_brand'
    | 'medalsocial_ai_tips'
    | 'medalsocial_patterns'
    | 'medalsocial_success'
    | 'medalsocial_powered_by'
    | 'medalsocial_auth_pages'
    | 'medalsocial_marketing_pages'
    | 'medalsocial_app_pages'
    | 'medalsocial_system_pages'
    | 'medalsocial_social_assets'
    | 'medalsocial_pitch_deck'
    | 'medalsocial_team_pitch'
    | 'medalsocial_fundraising_pitch'
    | 'medalsocial_sales_deck'
    | 'medalsocial_landing_page'
    | 'medalsocial_guides'
    | 'medalsocial_pricing'
    | 'medalsocial_app_dashboards'
    | 'medalsocial_animations'
    | 'medalsocial_strategy_architecture'
    | 'medalsocial_comparisons'
    | 'medalsocial_feature_showcase'
    | 'medalsocial_content_hub'
    | 'medalsocial_platform_infrastructure'
    | 'medalsocial_conversion_components'
    | 'medalsocial_learning_center'
    | 'medalsocial_email_communication'
    | 'medalsocial_forms_and_system'
    | 'medalsocial_thumbnails'
    | 'medalsocial_blog_thumbnails'
    | 'medalsocial_illustrations'
    | 'medalsocial_social_posters'
    | 'medalsocial_component_gallery';

export type FieldDef = {
    id: string;
    label: string;
    placeholder?: string;
    type?: 'text' | 'image';
};

export type VariantDef = {
    id: string;
    label: string;
    fields: FieldDef[];
    defaults: Record<string, string>;
};

export type TemplateGroup = 'Social' | 'Presentation' | 'App UI' | 'Brand' | 'Strategy' | 'Website' | 'Marketing' | 'Next Medal Component Gallery';

export type TemplateDef = {
    id: TemplateKey;
    label: string;
    category: string;
    group?: TemplateGroup;
    brandId?: string[];
    variants: VariantDef[];
    rendererType?: 'svg' | 'html';
    render: (values: Record<string, string>, accent: string, variantId: string) => JSX.Element;
};
