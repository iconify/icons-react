import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/r_h4v0zuc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="r_h4v0zuc"/>`,
		"fallback": "nodo:versus",
	});
}

export default Component;
