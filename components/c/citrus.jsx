import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/z/z1j7k2dhf.css';
import '../../css/w/wz2_h6b9e.css';
import '../../css/a/ar60oub-l.css';
import '../../css/u/ung_lr-ni.css';
import '../../css/q/qjvslkisf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="wm-shadow z1j7k2dhf"/><path class="wm-k wz2_h6b9e"/><path class="ar60oub-l wm-k"/><path class="ung_lr-ni wm-k"/><path class="qjvslkisf wm-k"/></g>`,
		"fallback": "withicons-retro:citrus",
	});
}

export default Component;
