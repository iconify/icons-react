import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/idb9hfmtv.css';
import '../../css/y/ybnad-8pw.css';
import '../../css/i/ixcml4bva.css';
import '../../css/m/muh2glplc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="idb9hfmtv"/><path class="ybnad-8pw"/><path class="ixcml4bva"/><path class="muh2glplc"/></g>`,
		"fallback": "fmicon:dent-dent-outline",
	});
}

export default Component;
