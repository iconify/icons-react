import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/ioz7bxb5f.css';
import '../../css/d/dgm4d22-d.css';
import '../../css/u/ut35r_b-t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ioz7bxb5f"/><path class="dgm4d22-d"/><path class="ut35r_b-t"/></g>`,
		"fallback": "fmicon:mobile-outline",
	});
}

export default Component;
