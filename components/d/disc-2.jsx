import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/a4kgm0beb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="a4kgm0beb"/>`,
		"fallback": "qingicon:disc-2",
	});
}

export default Component;
