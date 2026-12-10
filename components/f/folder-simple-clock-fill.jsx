import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n5k0g7bwj.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="n5k0g7bwj"/>`,
		"fallback": "pullo:folder-simple-clock-fill",
	});
}

export default Component;
