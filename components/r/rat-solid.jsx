import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/ls_7mt8hk.css';
import '../../css/d/d4utxj_ow.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ls_7mt8hk wm-k"/><path class="d4utxj_ow wm-a"/></g>`,
		"fallback": "withicons:rat-solid",
	});
}

export default Component;
