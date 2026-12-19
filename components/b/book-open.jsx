import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/ocv9jh6hy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ocv9jh6hy"/>`,
		"fallback": "qingicon:book-open",
	});
}

export default Component;
