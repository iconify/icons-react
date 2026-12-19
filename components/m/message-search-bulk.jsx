import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/tazu88b2p.css';
import '../../css/r/rsw6l3bjo.css';
import '../../css/n/nxlwbobkc.css';
import '../../css/r/rvbqmsb1k.css';
import '../../css/a/aavstb47x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="tazu88b2p"/><path class="rsw6l3bjo"/><path class="nxlwbobkc"/><path class="rvbqmsb1k"/><path class="aavstb47x"/></g>`,
		"fallback": "fmicon:message-search-bulk",
	});
}

export default Component;
