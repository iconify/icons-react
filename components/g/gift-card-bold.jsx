import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/g8_id1fgn.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="g8_id1fgn"/>`,
		"fallback": "pullo:gift-card-bold",
	});
}

export default Component;
