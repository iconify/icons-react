import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/p25_h_58s.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="p25_h_58s"/>`,
		"fallback": "pullo:folder-arrow-down",
	});
}

export default Component;
