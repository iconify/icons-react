import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/my32et4ii.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="my32et4ii"/>`,
		"fallback": "kineticons:numpy-logo-filled",
	});
}

export default Component;
