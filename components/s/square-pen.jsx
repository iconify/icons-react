import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/f/fi6vafblf.css';
import '../../css/l/l22rmjb6s.css';
import '../../css/n/ntw803jox.css';
import '../../css/s/sze6qkbhb.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVG6Atwx2lv" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="fi6vafblf"/></mask><mask id="SVGPDJXdeiR" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="l22rmjb6s"/></mask></defs><g mask="url(#SVG6Atwx2lv)" transform="translate(-.664 -.664)scale(1.083)"><path class="ntw803jox"/></g><g mask="url(#SVGPDJXdeiR)" transform="translate(-.664 -.664)scale(1.083)"><path class="sze6qkbhb"/></g></g>`,
		"fallback": "kubai-duotone:square-pen",
	});
}

export default Component;
