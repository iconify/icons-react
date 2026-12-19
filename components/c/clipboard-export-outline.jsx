import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/z3xgsmbkk.css';
import '../../css/x/xc11tib9t.css';
import '../../css/g/g7pg19pzs.css';
import '../../css/n/n-emgyb0f.css';
import '../../css/h/h-5l0x2pm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="z3xgsmbkk"/><path class="xc11tib9t"/><path class="g7pg19pzs"/><path class="n-emgyb0f"/><path class="h-5l0x2pm"/></g>`,
		"fallback": "fmicon:clipboard-export-outline",
	});
}

export default Component;
