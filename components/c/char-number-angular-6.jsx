import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/ewnssybsb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ewnssybsb"/>`,
		"fallback": "qingicon:char-number-angular-6",
	});
}

export default Component;
