import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zbva9k2cv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zbva9k2cv"/>`,
		"fallback": "nodo:folder-dashed",
	});
}

export default Component;
