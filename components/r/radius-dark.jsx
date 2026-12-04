import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lo7u1y8ac.css';

const viewBox = {"width":560,"height":560};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="lo7u1y8ac"/>`,
		"fallback": "thesvg-color:radius-dark",
	});
}

export default Component;
