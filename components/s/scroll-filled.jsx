import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/n/nxw1v4b4b.css';
import '../../css/i/igvg7d45r.css';
import '../../css/c/cn4od8bdx.css';
import '../../css/v/v7cxl3zwh.css';
import '../../css/e/ehw9fwbut.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG7ebh0KMD" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="nxw1v4b4b"/><path class="igvg7d45r"/></mask><g mask="url(#SVG7ebh0KMD)"><path class="cn4od8bdx"/></g><path class="v7cxl3zwh"/><path class="ehw9fwbut"/></g>`,
		"fallback": "kineticons:scroll-filled",
	});
}

export default Component;
