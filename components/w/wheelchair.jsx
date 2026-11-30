import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/t/t3vlhyp4b.css';
import '../../css/i/i8-u-zb3c.css';
import '../../css/u/uhgwhtq_c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGMmQTDbzI" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="t3vlhyp4b"/></mask></defs><g mask="url(#SVGMmQTDbzI)"><path class="i8-u-zb3c"/></g><path class="uhgwhtq_c"/></g>`,
		"fallback": "kubai-line:wheelchair",
	});
}

export default Component;
