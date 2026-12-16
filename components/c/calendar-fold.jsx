import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/x/xo_86yn2a.css';
import '../../css/h/hkvj5vbhf.css';
import '../../css/u/ux21visth.css';
import '../../css/c/cx165-bno.css';
import '../../css/p/pmfku6b2j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="wm-shadow xo_86yn2a"/><path class="hkvj5vbhf wm-shadow"/><path class="ux21visth"/><path class="cx165-bno"/><path class="pmfku6b2j"/></g>`,
		"fallback": "withicons-brutal:calendar-fold",
	});
}

export default Component;
