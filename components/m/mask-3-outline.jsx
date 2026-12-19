import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/muh2glplc.css';
import '../../css/c/c0oc2626c.css';
import '../../css/o/o-r52p-ud.css';
import '../../css/e/eiyg1ibcn.css';
import '../../css/u/uqiuzv4ch.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="muh2glplc"/><path class="c0oc2626c"/><path class="o-r52p-ud"/><path class="eiyg1ibcn"/><path class="uqiuzv4ch"/></g>`,
		"fallback": "fmicon:mask-3-outline",
	});
}

export default Component;
