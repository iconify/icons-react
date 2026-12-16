import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/q/qcann4bkn.css';
import '../../css/n/n1cufknev.css';
import '../../css/o/o7-ag87sb.css';
import '../../css/r/ripug-bop.css';
import '../../css/a/a72-vcbbk.css';
import '../../css/u/uy9x_eb7x.css';
import '../../css/v/v2dzgoy5e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="qcann4bkn wm-deco"/><path class="n1cufknev wm-deco"/><path class="o7-ag87sb wm-deco"/><path class="ripug-bop wm-k"/><path class="a72-vcbbk wm-a"/><path class="uy9x_eb7x wm-s"/><path class="v2dzgoy5e wm-k"/></g>`,
		"fallback": "withicons:lighthouse-blueprint",
	});
}

export default Component;
