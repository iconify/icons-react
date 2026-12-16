import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/l/l8pgqjbbp.css';
import '../../css/d/d4mid6bcb.css';
import '../../css/h/h4_m7v_pf.css';
import '../../css/d/dxq5iabhe.css';
import '../../css/h/hyaxdwb4k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="l8pgqjbbp wm-shadow"/><path class="d4mid6bcb wm-shadow"/><path class="h4_m7v_pf"/><path class="dxq5iabhe"/><path class="hyaxdwb4k"/></g>`,
		"fallback": "withicons-brutal:bed-double",
	});
}

export default Component;
