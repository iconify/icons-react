import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mpby73bri.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mpby73bri"/>`,
		"fallback": "fmicon:google-bold",
	});
}

export default Component;
