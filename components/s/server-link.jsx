import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/x-e95-b1k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="x-e95-b1k"/>`,
		"fallback": "qingicon:server-link",
	});
}

export default Component;
