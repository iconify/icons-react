import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/i1jpsis0y.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="i1jpsis0y"/>`,
		"fallback": "pullo:trash-arrow-up-light",
	});
}

export default Component;
