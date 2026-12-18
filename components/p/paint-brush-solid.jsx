import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/e0x09pyhz.css';
import '../../css/t/ttv1qwbjn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="e0x09pyhz"/><path class="ttv1qwbjn"/>`,
		"fallback": "pikaicons:paint-brush-solid",
	});
}

export default Component;
