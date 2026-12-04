import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lxktvfb8x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lxktvfb8x"/>`,
		"fallback": "cbi:orca-slicer",
	});
}

export default Component;
