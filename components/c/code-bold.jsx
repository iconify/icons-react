import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/z3jnvwb7r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="z3jnvwb7r"/>`,
		"fallback": "fmicon:code-bold",
	});
}

export default Component;
