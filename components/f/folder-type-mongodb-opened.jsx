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
		"content": `<style>.o3o2326fs {
  fill: var(--svg-color--00684a, #00684a);
  d: path("M26.72 11.19c-.9-1.05-1.67-2.11-1.83-2.33q-.03-.03-.06 0c-.16.22-.93 1.28-1.83 2.33c-7.72 9.65 1.22 16.16 1.22 16.16l.07.05c.07 1 .23 2.45.23 2.45h.67s.17-1.44.23-2.45l.07-.06s8.94-6.5 1.22-16.15ZM24.86 27.2s-.4-.33-.51-.51v-.02l.48-10.51s.05-.03.05 0l.48 10.51v.02c-.11.17-.51.51-.51.51Z");
}

.r6d63l8cy {
  fill: var(--svg-color--79bca7, #79bca7);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.zyu62pvpr {
  fill: var(--svg-color--79bca7, #79bca7);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}
</style><path class="r6d63l8cy"/><path class="zyu62pvpr"/><path class="o3o2326fs"/>`,
		"fallback": "vscode-icons:folder-type-mongodb-opened",
	});
}

export default Component;
