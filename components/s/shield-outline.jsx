import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/in0-74bja.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="in0-74bja"/>`,
		"fallback": "fmicon:shield-outline",
	});
}

export default Component;
