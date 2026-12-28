import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/z/zq7uu1gio.css';
import '../../css/d/dwdj3_b_r.css';
import '../../css/f/fmayadlbe.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="zq7uu1gio"/><path class="dwdj3_b_r"/><path class="fmayadlbe"/></g>`,
		"fallback": "flag:hu-4x3",
	});
}

export default Component;
