import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wky-wlb5k.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wky-wlb5k"/>`,
		"fallback": "pullo:globe-simple-pin-fill",
	});
}

export default Component;
