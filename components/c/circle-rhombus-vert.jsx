import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jmpby3bah.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jmpby3bah"/>`,
		"fallback": "qingicon:circle-rhombus-vert",
	});
}

export default Component;
