import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/li435_bzf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="li435_bzf"/>`,
		"fallback": "qingicon:arrow-line-right-s",
	});
}

export default Component;
