import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/muh2glplc.css';
import '../../css/h/hlu85ipeu.css';
import '../../css/g/gl8v3ccfj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="muh2glplc"/><path class="hlu85ipeu"/><path class="gl8v3ccfj"/></g>`,
		"fallback": "fmicon:info-circle-outline",
	});
}

export default Component;
