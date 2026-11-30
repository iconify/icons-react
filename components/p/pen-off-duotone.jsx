import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/d304px8mg.css';
import '../../css/c/cwlnp7btn.css';
import '../../css/s/s8-s61bjk.css';
import '../../css/v/vho3xwbtm.css';
import '../../css/w/w7yigxb1w.css';
import '../../css/s/sxs-rfblv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="d304px8mg"/><path class="cwlnp7btn"/><path class="s8-s61bjk"/><path class="vho3xwbtm"/><path class="w7yigxb1w"/><path class="sxs-rfblv"/></g>`,
		"fallback": "kineticons:pen-off-duotone",
	});
}

export default Component;
