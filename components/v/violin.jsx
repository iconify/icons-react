import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/emd435byt.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="emd435byt"/>`,
		"fallback": "pullo:violin",
	});
}

export default Component;
