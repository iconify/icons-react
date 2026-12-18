import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/h01tyzbfu.css';
import '../../css/p/pxe4qjbcu.css';
import '../../css/p/px9pbkbkm.css';
import '../../css/o/obrziz0gj.css';
import '../../css/p/p6q_u-fxz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="h01tyzbfu"><path class="pxe4qjbcu"/><path class="px9pbkbkm"/><path class="obrziz0gj"/><path class="p6q_u-fxz"/></g>`,
		"fallback": "biskit:more-square-2",
	});
}

export default Component;
