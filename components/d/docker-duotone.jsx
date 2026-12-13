import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/uneaqk75c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="primary uneaqk75c"/>`,
		"fallback": "iconaut:docker-duotone",
	});
}

export default Component;
