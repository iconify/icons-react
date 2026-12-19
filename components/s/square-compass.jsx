import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/ezv117bbe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ezv117bbe"/>`,
		"fallback": "qingicon:square-compass",
	});
}

export default Component;
