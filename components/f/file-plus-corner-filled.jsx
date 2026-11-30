import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/c/ckmuszbxy.css';
import '../../css/y/ynll0tdis.css';
import '../../css/s/syt-cogrr.css';
import '../../css/o/ohnxhybhx.css';
import '../../css/a/aprjbblaz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGPTQctblX" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="ckmuszbxy"/></mask><g mask="url(#SVGPTQctblX)"><path class="ynll0tdis"/></g><path class="syt-cogrr"/><path class="ohnxhybhx"/><path class="aprjbblaz"/></g>`,
		"fallback": "kineticons:file-plus-corner-filled",
	});
}

export default Component;
