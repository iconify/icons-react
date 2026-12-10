import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/w82pnvb1f.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="w82pnvb1f"/>`,
		"fallback": "pullo:regex",
	});
}

export default Component;
