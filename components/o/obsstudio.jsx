import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/ljru150se.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ljru150se"/>`,
		"fallback": "devicon-plain:obsstudio",
	});
}

export default Component;
