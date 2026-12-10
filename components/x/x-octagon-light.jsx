import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/ne_s9oxbj.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ne_s9oxbj"/>`,
		"fallback": "pullo:x-octagon-light",
	});
}

export default Component;
