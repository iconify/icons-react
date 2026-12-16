import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/pxgrn4llj.css';
import '../../css/c/c-ir_abyp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="pxgrn4llj"/><path class="c-ir_abyp wm-a"/></g>`,
		"fallback": "withicons:tablet-smartphone",
	});
}

export default Component;
