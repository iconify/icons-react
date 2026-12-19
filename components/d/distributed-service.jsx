import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mzi4_0m6t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mzi4_0m6t"/>`,
		"fallback": "qingicon:distributed-service",
	});
}

export default Component;
