import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/ybgsr3ihr.css';
import '../../css/r/r3af1abja.css';
import '../../css/p/p1_5fyf8a.css';
import '../../css/w/wln5v2lqx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ybgsr3ihr"/><path class="r3af1abja"/><path class="p1_5fyf8a"/><path class="wln5v2lqx"/></g>`,
		"fallback": "kubai-line:align-vertical-space-between",
	});
}

export default Component;
