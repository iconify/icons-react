import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/w/wc_n57jgv.css';
import '../../css/o/obfo882lw.css';
import '../../css/r/rut-w2beq.css';
import '../../css/k/kttgb7bkk.css';
import '../../css/m/m-eab4syx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="wc_n57jgv wm-shadow"/><path class="obfo882lw wm-shadow"/><path class="rut-w2beq"/><path class="kttgb7bkk"/><path class="m-eab4syx wm-s"/></g>`,
		"fallback": "withicons-brutal:monitor-check",
	});
}

export default Component;
