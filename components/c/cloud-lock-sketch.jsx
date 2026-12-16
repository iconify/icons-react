import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/f/fj-gu5cly.css';
import '../../css/z/zmg1q4l_k.css';
import '../../css/w/wh-cdz58v.css';
import '../../css/a/aebbnvbhz.css';
import '../../css/e/e_fxzr39r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="fj-gu5cly"/><path class="wm-k zmg1q4l_k"/><path class="wh-cdz58v wm-k"/><path class="aebbnvbhz wm-a"/><path class="e_fxzr39r wm-s"/></g>`,
		"fallback": "withicons:cloud-lock-sketch",
	});
}

export default Component;
