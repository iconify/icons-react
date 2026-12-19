import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fng6irbns.css';
import '../../css/n/n4b2l_bjv.css';
import '../../css/f/ft5dv1b6b.css';
import '../../css/g/gu4evdwni.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<mask id="SVGT2wJkd6H" width="24" height="24" x="0" y="0" maskUnits="userSpaceOnUse"><rect class="fng6irbns"/><path class="n4b2l_bjv"/></mask><g mask="url(#SVGT2wJkd6H)" class="ft5dv1b6b"><path class="gu4evdwni"/></g>`,
		"fallback": "fmicon:compass-bold",
	});
}

export default Component;
