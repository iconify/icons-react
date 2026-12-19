import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/myg0hyryk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="myg0hyryk"/>`,
		"fallback": "fmicon:augur-rep-bold",
	});
}

export default Component;
