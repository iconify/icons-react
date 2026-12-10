import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/ul5sm9_vv.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ul5sm9_vv"/>`,
		"fallback": "pullo:coffee-cup-takeaway-bold",
	});
}

export default Component;
