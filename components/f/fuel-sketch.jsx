import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/n/n0px1jghf.css';
import '../../css/f/fdv_z-xvp.css';
import '../../css/f/fm9u7-buk.css';
import '../../css/o/o_mr_lbvo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="n0px1jghf"/><path class="fdv_z-xvp wm-k"/><path class="fm9u7-buk wm-k"/><path class="o_mr_lbvo wm-a"/></g>`,
		"fallback": "withicons:fuel-sketch",
	});
}

export default Component;
