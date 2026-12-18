import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/r5igjwbew.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="r5igjwbew"/>`,
		"fallback": "pikaicons:send-plane-horizontal-solid",
	});
}

export default Component;
