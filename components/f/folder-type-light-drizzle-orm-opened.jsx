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
		"content": `<style>.sxug-3biw {
  fill: var(--svg-color--585858, #585858);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.x_vyizbli {
  fill: var(--svg-color--585858, #585858);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.zpc94sbyf {
  d: path("M13.24 23.02a.92.9-15.81 0 1 .34 1.24l-2.96 5.17a.92.9-15.81 0 1-1.25.34a.92.91-15.81 0 1-.35-1.24l2.96-5.16a.93.92-15.81 0 1 1.26-.35m6.38-3.96a.92.9-15.81 0 1 .34 1.24L17 25.47a.92.9-15.81 0 1-1.25.34a.92.91-15.81 0 1-.35-1.24l2.96-5.16a.93.92-15.81 0 1 1.26-.35m9.81 0a.92.91-15.81 0 1 .35 1.24l-2.96 5.17a.92.91-15.81 0 1-1.26.34a.92.9-15.81 0 1-.34-1.24l2.96-5.16a.92.9-15.81 0 1 1.25-.35m-6.38 3.96a.92.91-15.81 0 1 .35 1.24l-2.96 5.17a.92.91-15.81 0 1-1.26.34a.92.9-15.81 0 1-.34-1.24l2.95-5.16a.93.92-15.81 0 1 1.26-.35");
}
</style><path class="x_vyizbli"/><path class="sxug-3biw"/><path class="zpc94sbyf"/>`,
		"fallback": "vscode-icons:folder-type-light-drizzle-orm-opened",
	});
}

export default Component;
