import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/e/e702lpvjq.css';
import '../../css/x/x01co2bth.css';
import '../../css/h/h7v02sbnl.css';
import '../../css/d/d8gnd_bzm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="e702lpvjq"/><path class="wm-a x01co2bth"/><path class="h7v02sbnl wm-k"/><path class="d8gnd_bzm wm-a"/></g>`,
		"fallback": "withicons:lungs-sketch",
	});
}

export default Component;
