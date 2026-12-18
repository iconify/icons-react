import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/u/uj-yax-wc.css';
import '../../css/y/ylhr2lbtd.css';
import '../../css/v/v3p0hgbgm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="uj-yax-wc"/><path class="ylhr2lbtd"/><path class="v3p0hgbgm"/></g>`,
		"fallback": "kubai-line:blood-bag",
	});
}

export default Component;
