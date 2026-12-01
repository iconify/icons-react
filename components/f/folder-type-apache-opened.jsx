import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":32,"height":32};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.phwe8-bet {
  fill: var(--svg-color--dd552c, #dd552c);
  d: path("M22.46 17.25a38 38 0 0 1 1.79-3.85c-.97-.72-1.9-2.27-2.28-2.95q-.2.24-.26.48c-.36 1.29.92 2.85-.11 2.29c-.86-.48-2.79-1.52-3.53-.49c.83 1.07 2.99 3.73 4.39 4.52m4.65-.73c-1.1-.4 1.16-1.46 1.9-2.58q.16-.23.22-.52a9 9 0 0 1-4.67.11a50 50 0 0 0-1.72 3.91a19 19 0 0 0 6.95 1.28c.63-1.62-1.62-1.82-2.67-2.2z");
}

.ptuwsybjl {
  fill: var(--svg-color--d22128, #d22128);
  d: path("M21.05 21.1a67 67 0 0 1 1.41-3.85c-1.4-.79-3.56-3.45-4.38-4.53q-.23.31-.29.9c-.18 2.12 2.01 3.69 1.58 3.97c-.58.38-1.73-.9-2.18-.08a17 17 0 0 0 3.86 3.58zm.43.21a16 16 0 0 0 5.1.72c.3-.84-.84-.92-.94-1.59c-.08-.51 3.03.44 4.03-1.44l.12-.27c-3.69 0-6.3-1.02-6.95-1.29a62 62 0 0 0-1.36 3.87");
}

.wogq3b_pf {
  fill: var(--svg-color--b46147, #b46147);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.xb_fcabdc {
  fill: var(--svg-color--f79a23, #f79a23);
  d: path("M24.24 13.4a14 14 0 0 1 1.99-2.87s-.69 1-1.68 3c.6.16 2.3.49 4.67-.11c.06-.44-.23-.91-1.68-1.07c-.93-.11 1.14-2.25-.36-3.26L27.03 9l-.15-.06c-1.76-.44-2.01 2.52-2.7 1.88c-1.13-1.03-1.85-.79-2.21-.38c.38.69 1.31 2.24 2.27 2.95");
}

.y4djaxxpg {
  fill: var(--svg-color--b46147, #b46147);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.zyfijsb2c {
  fill: var(--svg-color--7c297d, #7c297d);
  d: path("M21.48 21.31a70 70 0 0 0-1.16 4.08c2.18.72 4.18 0 4.25-.88v-.03c.05-.93-1.36-.42-1.33-.97c.04-.58 2.47-.01 3.22-1.23l.12-.26a17 17 0 0 1-5.1-.72m-4.29-3.79l-.09.2c-.42 1.37 2.56 3.21 2.16 3.62c-.37.36-.84-.47-1.43-.13l-.2.15c-.66.69-.01 2.65 1.87 3.7a111 111 0 0 0-1.3 4.85c.15-.06.34-.11.39-.25c.07-.3.49-2.03 1.2-4.39c0 0 .12-.49.36-1.28a82 82 0 0 1 .9-2.88a17 17 0 0 1-3.86-3.59");
}
</style><path class="y4djaxxpg"/><path class="wogq3b_pf"/><path class="xb_fcabdc"/><path class="ptuwsybjl"/><path class="phwe8-bet"/><path class="zyfijsb2c"/>`,
		"fallback": "vscode-icons:folder-type-apache-opened",
	});
}

export default Component;
