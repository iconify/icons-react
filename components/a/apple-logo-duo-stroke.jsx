import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qszk9bb1b.css';
import '../../css/w/w4e-7nruw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qszk9bb1b"/><path class="w4e-7nruw"/>`,
		"fallback": "pikaicons:apple-logo-duo-stroke",
	});
}

export default Component;
