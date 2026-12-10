import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s-pshgn3x.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="s-pshgn3x"/>`,
		"fallback": "pullo:alarm-check-thin",
	});
}

export default Component;
