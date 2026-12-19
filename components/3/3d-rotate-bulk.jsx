import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/xme7de77h.css';
import '../../css/d/dv5pw8bok.css';
import '../../css/f/fr7wvgbvb.css';
import '../../css/r/rkavrs1_a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path clip-rule="evenodd" class="xme7de77h"/><path class="dv5pw8bok"/><path class="fr7wvgbvb"/><path class="rkavrs1_a"/></g>`,
		"fallback": "fmicon:3d-rotate-bulk",
	});
}

export default Component;
