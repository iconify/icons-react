import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jrh4b7bwz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jrh4b7bwz"/>`,
		"fallback": "pikaicons:question-mark-circle-solid",
	});
}

export default Component;
