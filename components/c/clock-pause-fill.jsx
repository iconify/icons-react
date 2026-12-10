import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/f7w7c4blf.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="f7w7c4blf"/>`,
		"fallback": "pullo:clock-pause-fill",
	});
}

export default Component;
