import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wjvnjhb0z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wjvnjhb0z"/>`,
		"fallback": "qingicon:arrow-down-line-s",
	});
}

export default Component;
