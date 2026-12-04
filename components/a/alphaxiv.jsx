import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jj94wqb8k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jj94wqb8k"/>`,
		"fallback": "thesvg-color:alphaxiv",
	});
}

export default Component;
