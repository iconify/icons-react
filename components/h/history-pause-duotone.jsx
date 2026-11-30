import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/afl3zhakc.css';
import '../../css/m/m4e_agzds.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="afl3zhakc secondary"/><path class="m4e_agzds primary"/></g>`,
		"fallback": "iconaut:history-pause-duotone",
	});
}

export default Component;
