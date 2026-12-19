import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zhm4i7b3y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zhm4i7b3y"/>`,
		"fallback": "qingicon:char-letter-r",
	});
}

export default Component;
