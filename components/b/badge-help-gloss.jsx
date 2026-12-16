import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/f7up3wbkf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="f7up3wbkf"/>`,
		"fallback": "withicons:badge-help-gloss",
	});
}

export default Component;
