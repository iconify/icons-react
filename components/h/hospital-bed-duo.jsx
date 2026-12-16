import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/veg8j1byi.css';
import '../../css/i/i_isr854p.css';
import '../../css/d/d-r-ufb-w.css';
import '../../css/b/b1-ok5bzt.css';
import '../../css/g/g1b3l2bfw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="veg8j1byi"/><path class="i_isr854p wm-a"/><path class="d-r-ufb-w wm-s"/><path class="b1-ok5bzt"/><path class="g1b3l2bfw wm-a"/></g>`,
		"fallback": "withicons:hospital-bed-duo",
	});
}

export default Component;
