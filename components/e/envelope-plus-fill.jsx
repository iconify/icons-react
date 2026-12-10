import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/id-0ax9uo.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="id-0ax9uo"/>`,
		"fallback": "pullo:envelope-plus-fill",
	});
}

export default Component;
