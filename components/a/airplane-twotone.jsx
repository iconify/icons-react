import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/svhlxn78f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="svhlxn78f"/>`,
		"fallback": "fmicon:airplane-twotone",
	});
}

export default Component;
