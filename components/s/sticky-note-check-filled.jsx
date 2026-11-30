import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/j8u59ubth.css';
import '../../css/y/yq_y6dxkl.css';
import '../../css/i/i9f-ksbvt.css';
import '../../css/q/q-frw9b4o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGVo50qeXX" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="j8u59ubth"/></mask><g mask="url(#SVGVo50qeXX)"><path class="yq_y6dxkl"/></g><path class="i9f-ksbvt"/><path class="q-frw9b4o"/></g>`,
		"fallback": "kineticons:sticky-note-check-filled",
	});
}

export default Component;
