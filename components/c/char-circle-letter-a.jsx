import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vrukgbb6x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vrukgbb6x"/>`,
		"fallback": "qingicon:char-circle-letter-a",
	});
}

export default Component;
