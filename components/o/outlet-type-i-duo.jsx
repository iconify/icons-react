import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/efv08rb7d.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/y5mcnlb9h.css';
import '../../css/w/wh1b7hi3v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="efv08rb7d secondary"/><g class="dt0cm9dhy primary"><path class="y5mcnlb9h"/><path class="wh1b7hi3v"/></g>`,
		"fallback": "iconaut:outlet-type-i-duo",
	});
}

export default Component;
