import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hz0t2ac3j.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hz0t2ac3j"/>`,
		"fallback": "pullo:file-user-fill",
	});
}

export default Component;
