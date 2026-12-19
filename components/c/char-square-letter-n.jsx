import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gqj24dfxy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gqj24dfxy"/>`,
		"fallback": "qingicon:char-square-letter-n",
	});
}

export default Component;
