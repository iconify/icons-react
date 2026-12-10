import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/ygcmw7b4x.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ygcmw7b4x"/>`,
		"fallback": "pullo:clock-warning-light",
	});
}

export default Component;
