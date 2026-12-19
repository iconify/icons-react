import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/neazaobgv.css';
import '../../css/a/adgsvxlot.css';
import '../../css/m/muh2glplc.css';
import '../../css/q/q2o8t6b7e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="neazaobgv"/><path class="adgsvxlot"/><path class="muh2glplc"/><path class="q2o8t6b7e"/></g>`,
		"fallback": "fmicon:code-circle-outline",
	});
}

export default Component;
