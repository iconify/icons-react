import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/om83lcbzn.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="om83lcbzn"/>`,
		"fallback": "pullo:guitar-electric-thin",
	});
}

export default Component;
