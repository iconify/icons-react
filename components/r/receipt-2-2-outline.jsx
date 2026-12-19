import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/d6v_3kr6k.css';
import '../../css/c/cca7nxb6m.css';
import '../../css/a/aporv1bll.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="d6v_3kr6k"/><path class="cca7nxb6m"/><path class="aporv1bll"/></g>`,
		"fallback": "fmicon:receipt-2-2-outline",
	});
}

export default Component;
