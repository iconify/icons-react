import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/oubdkebpz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="oubdkebpz"/>`,
		"fallback": "qingicon:char-square-number-angular-3",
	});
}

export default Component;
