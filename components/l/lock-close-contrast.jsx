import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cfhur-byf.css';
import '../../css/n/nzduolbwk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cfhur-byf"/><path class="nzduolbwk"/>`,
		"fallback": "pikaicons:lock-close-contrast",
	});
}

export default Component;
