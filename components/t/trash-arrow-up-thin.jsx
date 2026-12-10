import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/g_jlfq2km.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="g_jlfq2km"/>`,
		"fallback": "pullo:trash-arrow-up-thin",
	});
}

export default Component;
