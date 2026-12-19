import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/av1mecckt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="av1mecckt"/>`,
		"fallback": "qingicon:align-vert-distribute-start",
	});
}

export default Component;
