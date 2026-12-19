import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/np4wwxb_s.css';
import '../../css/p/ptfsa7xlm.css';
import '../../css/t/tfkt88q3n.css';
import '../../css/i/ixusfmb5a.css';
import '../../css/e/e5cs33bso.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="np4wwxb_s"/><path class="ptfsa7xlm"/><path class="tfkt88q3n"/><path class="ixusfmb5a"/><path class="e5cs33bso"/></g>`,
		"fallback": "fmicon:gas-station-bulk",
	});
}

export default Component;
