import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/flgq8ub9c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="flgq8ub9c"/>`,
		"fallback": "qingicon:cloud-ai",
	});
}

export default Component;
