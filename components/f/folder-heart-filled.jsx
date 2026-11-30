import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/rj-v7tbuj.css';
import '../../css/n/ndvj2fxjr.css';
import '../../css/e/eovktwpbq.css';
import '../../css/z/zmo17s74k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="rj-v7tbuj"/><path class="ndvj2fxjr"/><path class="eovktwpbq"/><path class="zmo17s74k"/></g>`,
		"fallback": "kineticons:folder-heart-filled",
	});
}

export default Component;
