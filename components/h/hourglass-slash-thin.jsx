import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j_nr0nb4d.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="j_nr0nb4d"/>`,
		"fallback": "pullo:hourglass-slash-thin",
	});
}

export default Component;
