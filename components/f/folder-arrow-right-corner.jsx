import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hh4170bge.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hh4170bge"/>`,
		"fallback": "qingicon:folder-arrow-right-corner",
	});
}

export default Component;
