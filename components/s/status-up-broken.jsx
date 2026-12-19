import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/o/oo3f1ez_f.css';
import '../../css/f/fhkotssvo.css';
import '../../css/a/adxecqsvv.css';
import '../../css/t/t6u4_dbrv.css';
import '../../css/e/e104fccho.css';
import '../../css/z/zsvsl0pdf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="oo3f1ez_f"/><path class="fhkotssvo"/><path class="adxecqsvv"/><path class="t6u4_dbrv"/><path class="e104fccho"/><path class="zsvsl0pdf"/></g>`,
		"fallback": "fmicon:status-up-broken",
	});
}

export default Component;
