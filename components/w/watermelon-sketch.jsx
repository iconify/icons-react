import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/u/um10p8-7j.css';
import '../../css/c/ckzox_oee.css';
import '../../css/w/whqdyd13w.css';
import '../../css/a/aezxtwb1c.css';
import '../../css/g/glc50fhbc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="um10p8-7j wm-k"/><path class="ckzox_oee wm-a"/><path class="whqdyd13w wm-k"/><path class="aezxtwb1c wm-a"/><path class="glc50fhbc wm-s"/></g>`,
		"fallback": "withicons:watermelon-sketch",
	});
}

export default Component;
