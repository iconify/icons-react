import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/ench7wb9p.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ench7wb9p"/>`,
		"fallback": "pullo:clock-slash-light",
	});
}

export default Component;
