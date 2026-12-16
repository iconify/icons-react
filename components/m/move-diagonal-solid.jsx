import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/ryap_34sg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ryap_34sg"/>`,
		"fallback": "withicons:move-diagonal-solid",
	});
}

export default Component;
