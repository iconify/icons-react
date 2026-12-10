import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s35n0tb9q.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="s35n0tb9q"/>`,
		"fallback": "pullo:hourglass-slash-light",
	});
}

export default Component;
