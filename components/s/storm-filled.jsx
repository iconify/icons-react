import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/z/zfl6d7rjt.css';
import '../../css/o/oi7bpfbgn.css';
import '../../css/b/bcq2mt3-h.css';
import '../../css/y/yb77oxbsr.css';
import '../../css/o/oryewxbge.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG6u0cDbEM" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="zfl6d7rjt"/></mask><mask id="SVGSvIAKdPm" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="oi7bpfbgn"/></mask><g mask="url(#SVG6u0cDbEM)"><path class="bcq2mt3-h"/></g><path class="yb77oxbsr"/><g mask="url(#SVGSvIAKdPm)"><path class="oryewxbge"/></g></g>`,
		"fallback": "kineticons:storm-filled",
	});
}

export default Component;
