import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n5rsi5bck.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="n5rsi5bck"/>`,
		"fallback": "qingicon:char-square-number-angular-7",
	});
}

export default Component;
