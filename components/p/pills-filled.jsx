import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/l/lcg1p6xmv.css';
import '../../css/r/r9c6qbbtg.css';
import '../../css/l/lsn7l9g_z.css';
import '../../css/z/zf5km8q_i.css';
import '../../css/x/xd3qt-rvl.css';
import '../../css/k/kugbxkmug.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGtPg5PSwI" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="lcg1p6xmv"/><path class="r9c6qbbtg"/></mask><g mask="url(#SVGtPg5PSwI)"><path class="lsn7l9g_z"/><path class="zf5km8q_i"/><path class="xd3qt-rvl"/><path class="kugbxkmug"/></g></g>`,
		"fallback": "kineticons:pills-filled",
	});
}

export default Component;
