import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hzp4wacfn.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/j-zpqnb1o.css';
import '../../css/i/ih_gvhdaq.css';
import '../../css/i/i0k_qebez.css';
import '../../css/p/p5wrtcb1s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hzp4wacfn secondary"/><g class="dt0cm9dhy primary"><path class="j-zpqnb1o"/><path class="ih_gvhdaq"/><path class="i0k_qebez"/><path class="p5wrtcb1s"/></g>`,
		"fallback": "iconaut:laptop-record-duo",
	});
}

export default Component;
