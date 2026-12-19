import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/whwgj7bnh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="whwgj7bnh"/>`,
		"fallback": "qingicon:char-square-number-angular-8",
	});
}

export default Component;
