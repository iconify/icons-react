import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/ndz029bgg.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ndz029bgg"/>`,
		"fallback": "pullo:money-bag-fill",
	});
}

export default Component;
