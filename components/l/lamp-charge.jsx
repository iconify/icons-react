import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/w/wh63t9z2w.css';
import '../../css/i/ick8o1b-y.css';
import '../../css/o/ozb0t9vms.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="wh63t9z2w"/><path class="ick8o1b-y"/><path class="ozb0t9vms"/></g>`,
		"fallback": "biskit:lamp-charge",
	});
}

export default Component;
