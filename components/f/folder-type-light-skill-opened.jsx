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
		"content": `<style>.m-9tibbot {
  stroke: var(--svg-color--fff, #fff);
  stroke-width: var(--svg-stroke-width--2-03px, 2.03px);
  d: path("m20.76 12.58l5.86 3.38v6.78l-5.86 3.38l-5.87-3.38v-6.78z");
}

.sxug-3biw {
  fill: var(--svg-color--585858, #585858);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.x_vyizbli {
  fill: var(--svg-color--585858, #585858);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.zjo2t7b4s {
  d: path("m20.76 8.85l9.09 5.25v10.5l-9.09 5.25l-9.09-5.25V14.1z");
}
</style><path class="x_vyizbli"/><path class="sxug-3biw"/><path class="zjo2t7b4s"/><path class="m-9tibbot"/>`,
		"fallback": "vscode-icons:folder-type-light-skill-opened",
	});
}

export default Component;
