import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/z1xm0rl3p.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="z1xm0rl3p"/>`,
		"fallback": "pullo:section-sign-bold",
	});
}

export default Component;
