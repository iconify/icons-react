import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fnb91kb7g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fnb91kb7g"/>`,
		"fallback": "withicons:french-fries-gloss",
	});
}

export default Component;
