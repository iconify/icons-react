import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/q/qpghogxhl.css';
import '../../css/j/jjes8z95o.css';
import '../../css/f/fwpz3fs0j.css';
import '../../css/m/mpvr-uwjn.css';
import '../../css/f/fy5m9obzw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="qpghogxhl wm-shadow"/><path class="jjes8z95o wm-shadow"/><path class="fwpz3fs0j"/><path class="mpvr-uwjn"/><path class="fy5m9obzw"/></g>`,
		"fallback": "withicons-brutal:potted-plant",
	});
}

export default Component;
