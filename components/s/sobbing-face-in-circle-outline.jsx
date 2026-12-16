import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/ddsias4-x.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ddsias4-x"/>`,
		"fallback": "pinhead:sobbing-face-in-circle-outline",
	});
}

export default Component;
