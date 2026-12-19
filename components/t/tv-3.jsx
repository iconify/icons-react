import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/e55kq6bby.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="e55kq6bby"/>`,
		"fallback": "qingicon:tv-3",
	});
}

export default Component;
