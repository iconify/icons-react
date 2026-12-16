import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zkc371y5m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zkc371y5m"/>`,
		"fallback": "withicons:mic-2-gloss",
	});
}

export default Component;
