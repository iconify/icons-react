import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/g9k0awbxa.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="g9k0awbxa"/>`,
		"fallback": "pullo:database-plus-bold",
	});
}

export default Component;
