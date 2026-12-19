import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/l/l__ffqbyv.css';
import '../../css/i/i2wz9nbby.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="l__ffqbyv"/><path class="i2wz9nbby"/></g>`,
		"fallback": "fmicon:location-minus-broken",
	});
}

export default Component;
