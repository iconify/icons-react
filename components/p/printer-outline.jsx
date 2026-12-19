import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/p3810kbpt.css';
import '../../css/e/eym4pkbmr.css';
import '../../css/m/mkjgbxs-i.css';
import '../../css/n/n4gu30r3t.css';
import '../../css/y/yofyksaco.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="p3810kbpt"/><path class="eym4pkbmr"/><path class="mkjgbxs-i"/><path class="n4gu30r3t"/><path class="yofyksaco"/></g>`,
		"fallback": "fmicon:printer-outline",
	});
}

export default Component;
