import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/b806p9bmj.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="b806p9bmj"/>`,
		"fallback": "pullo:money-bag",
	});
}

export default Component;
