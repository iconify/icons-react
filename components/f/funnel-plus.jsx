import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kyu37td2s.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kyu37td2s"/>`,
		"fallback": "pullo:funnel-plus",
	});
}

export default Component;
