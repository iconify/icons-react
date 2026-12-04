import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/uuq0kr04v.css';

const viewBox = {"width":807,"height":818};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="uuq0kr04v"/>`,
		"fallback": "thesvg-color:curio-dark",
	});
}

export default Component;
