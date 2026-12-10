import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wnbtjs8_a.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wnbtjs8_a"/>`,
		"fallback": "pullo:clipboard-plus-thin",
	});
}

export default Component;
