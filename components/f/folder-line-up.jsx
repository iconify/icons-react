import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hwhwd3blb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hwhwd3blb"/>`,
		"fallback": "qingicon:folder-line-up",
	});
}

export default Component;
