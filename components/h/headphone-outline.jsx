import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/x3jk8_9aa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="x3jk8_9aa"/>`,
		"fallback": "fmicon:headphone-outline",
	});
}

export default Component;
