import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/q3td4qdsi.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="q3td4qdsi"/>`,
		"fallback": "pinhead:scalene-triangle-outline",
	});
}

export default Component;
