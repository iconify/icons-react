import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/e51fhlm0r.css';
import '../../css/n/n3-lgzbsp.css';
import '../../css/n/nhrvz8b-n.css';
import '../../css/x/x2l3d1bnt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="e51fhlm0r"/><path class="n3-lgzbsp"/><path class="nhrvz8b-n"/><path class="x2l3d1bnt"/></g>`,
		"fallback": "fmicon:educare-ekt-bold",
	});
}

export default Component;
