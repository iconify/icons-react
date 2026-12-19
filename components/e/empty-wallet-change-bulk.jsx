import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/ajavd3dij.css';
import '../../css/p/pfz5lntee.css';
import '../../css/h/h4v2tnb-c.css';
import '../../css/l/lblxk3kne.css';
import '../../css/o/o0_jbabtw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ajavd3dij"/><path class="pfz5lntee"/><path class="h4v2tnb-c"/><path class="lblxk3kne"/><path class="o0_jbabtw"/></g>`,
		"fallback": "fmicon:empty-wallet-change-bulk",
	});
}

export default Component;
