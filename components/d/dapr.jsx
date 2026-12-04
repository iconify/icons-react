import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/c9p81wa2u.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="c9p81wa2u"/>`,
		"fallback": "devicon-plain:dapr",
	});
}

export default Component;
