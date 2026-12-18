import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gpqlajb2w.css';
import '../../css/t/ttv1qwbjn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gpqlajb2w"/><path class="ttv1qwbjn"/>`,
		"fallback": "pikaicons:paint-brush-duo-solid",
	});
}

export default Component;
