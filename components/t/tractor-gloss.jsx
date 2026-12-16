import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/ofcf3x9zo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ofcf3x9zo wm-k"/>`,
		"fallback": "withicons:tractor-gloss",
	});
}

export default Component;
