import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/m/mw07ecbqs.css';
import '../../css/i/ilvz5bfkx.css';
import '../../css/u/u50e3023y.css';
import '../../css/q/qeb0icuyk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="mw07ecbqs"/><path class="ilvz5bfkx"/><path class="u50e3023y"/><path class="qeb0icuyk"/></g>`,
		"fallback": "kubai-line:bell-ai",
	});
}

export default Component;
