import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/h1nbttbey.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="h1nbttbey"/>`,
		"fallback": "qingicon:char-circle-number-angular-8",
	});
}

export default Component;
