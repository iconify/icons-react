import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zxdbk6cca.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zxdbk6cca"/>`,
		"fallback": "pullo:route",
	});
}

export default Component;
