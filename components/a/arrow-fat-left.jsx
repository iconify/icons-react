import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/i9u34k08k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="i9u34k08k"/>`,
		"fallback": "qingicon:arrow-fat-left",
	});
}

export default Component;
