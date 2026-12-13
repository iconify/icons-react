import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/l0o0pn9oy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="l0o0pn9oy"/>`,
		"fallback": "iconaut:microsoft-edge-solid",
	});
}

export default Component;
