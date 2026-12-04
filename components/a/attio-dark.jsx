import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/f0vuet89i.css';

const viewBox = {"width":69,"height":56};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="f0vuet89i"/>`,
		"fallback": "thesvg-color:attio-dark",
	});
}

export default Component;
