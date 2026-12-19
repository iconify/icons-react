import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/u1s0efi4i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="u1s0efi4i"/>`,
		"fallback": "fmicon:repeat-circle-bold",
	});
}

export default Component;
