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
		"content": `<style>.bzjiryfvt {
  fill: var(--svg-color--2b4e8d, #2b4e8d);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21zm0 18.7H6.6V11.8h20.8zm0-14.5h-8.2l1.1-2.1h7.1z");
}

.fzlkvhb5s {
  fill: var(--svg-color--1868f2, #1868f2);
  d: path("M10 11.6h6.66v4.86L23.34 30h-6.68L10 16.46zm13.34 4.86V11.6H30v4.86l-6.1 12.39l-3.34-6.78z");
}

.u_z7v7bwo {
  fill: var(--svg-color--2b4e8d, #2b4e8d);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}
</style><path class="bzjiryfvt"/><path class="u_z7v7bwo"/><path class="fzlkvhb5s"/>`,
		"fallback": "vscode-icons:folder-type-vagrant-opened",
	});
}

export default Component;
