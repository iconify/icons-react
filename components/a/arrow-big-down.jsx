import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/l/l95sqsb1j.css';
import '../../css/r/rtx6_poif.css';
import '../../css/j/jjkin3rvb.css';
import '../../css/o/oejewbcik.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="l95sqsb1j wm-shadow"/><path class="rtx6_poif wm-shadow"/><path class="jjkin3rvb"/><path class="oejewbcik"/></g>`,
		"fallback": "withicons-brutal:arrow-big-down",
	});
}

export default Component;
