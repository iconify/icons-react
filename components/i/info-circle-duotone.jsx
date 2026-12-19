import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yovohjbid.css';
import '../../css/x/xatq_ubfb.css';
import '../../css/b/bek7ak1jf.css';
import '../../css/f/fu6clbexy.css';
import '../../css/c/c9q7ivbrf.css';
import '../../css/y/y1v-njajs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yovohjbid"/><path class="xatq_ubfb"/><path class="bek7ak1jf"/></g><path class="fu6clbexy"/><path class="c9q7ivbrf"/><path class="y1v-njajs"/></g>`,
		"fallback": "fmicon:info-circle-duotone",
	});
}

export default Component;
