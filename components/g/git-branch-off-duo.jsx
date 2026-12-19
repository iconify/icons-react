import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ikd50l1ct.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/cc7yghivm.css';
import '../../css/y/y0j8ap6bi.css';
import '../../css/k/kc4ex-tvy.css';
import '../../css/c/c8hjknb3e.css';
import '../../css/v/vva2vqb5i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ikd50l1ct secondary"/><g class="dt0cm9dhy primary"><path class="cc7yghivm"/><path class="y0j8ap6bi"/><path class="kc4ex-tvy"/><path class="c8hjknb3e"/><path class="vva2vqb5i"/></g>`,
		"fallback": "iconaut:git-branch-off-duo",
	});
}

export default Component;
