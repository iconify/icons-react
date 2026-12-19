import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n529u6bpu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="n529u6bpu"/>`,
		"fallback": "qingicon:char-square-number-angular-6",
	});
}

export default Component;
