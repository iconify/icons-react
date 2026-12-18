import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/w7fe5objv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="w7fe5objv"/>`,
		"fallback": "pikaicons:chevron-left",
	});
}

export default Component;
