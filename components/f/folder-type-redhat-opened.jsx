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
		"content": `<style>.c_5gjjb3r {
  d: path("M26.57 22.12c.18.88.18.98.18 1.1c0 1.5-1.7 2.34-3.92 2.34c-5.04 0-9.45-2.95-9.45-4.9a2 2 0 0 1 .16-.78l.4-.98l-.02.2c0 1 3.9 4.24 9.15 4.24c1.35 0 3.3-.28 3.3-1.89l-.03-.37z");
}

.ew1ufibbx {
  fill: var(--svg-color--dc7a7a, #dc7a7a);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.lsf-avb-a {
  fill: var(--svg-color--dc7a7a, #dc7a7a);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.vpgfrhbrg {
  fill: var(--svg-color--e00, #e00);
  d: path("M23.07 23.32c1.35 0 3.3-.28 3.3-1.89l-.04-.36l-.8-3.5c-.18-.76-.34-1.11-1.68-1.78c-1.04-.54-3.32-1.41-4-1.41c-.64 0-.82.8-1.56.8c-.73 0-1.25-.6-1.93-.6c-.65 0-1.07.44-1.4 1.35c0 0-.9 2.55-1.01 2.93l-.03.2c0 1 3.9 4.25 9.15 4.27m3.5-1.23c.19.88.19.98.19 1.09c0 1.5-1.7 2.35-3.92 2.35c-5.04 0-9.45-2.95-9.45-4.9a2 2 0 0 1 .16-.79c-1.81.09-4.16.4-4.16 2.48c0 3.39 8.04 7.57 14.4 7.57c4.88 0 6.11-2.21 6.11-3.95c0-1.37-1.18-2.92-3.32-3.85");
}
</style><path class="lsf-avb-a"/><path class="ew1ufibbx"/><path class="vpgfrhbrg"/><path class="c_5gjjb3r"/>`,
		"fallback": "vscode-icons:folder-type-redhat-opened",
	});
}

export default Component;
