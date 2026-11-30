import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ivk4p7bwa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ivk4p7bwa"/>`,
		"fallback": "kineticons:airbrake-logo",
	});
}

export default Component;
