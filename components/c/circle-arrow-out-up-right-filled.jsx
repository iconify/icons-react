import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/o/oc2--hb6t.css';
import '../../css/t/tupq48b3n.css';
import '../../css/f/fmsh05bux.css';
import '../../css/p/pb81u0kgl.css';
import '../../css/m/mftpfxuvs.css';
import '../../css/j/jm-26ebop.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGrT9t8dGW" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="oc2--hb6t"/></mask><mask id="SVGoud4WbxP" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="tupq48b3n"/></mask><g mask="url(#SVGrT9t8dGW)"><path class="fmsh05bux"/></g><path class="pb81u0kgl"/><g mask="url(#SVGoud4WbxP)"><path class="mftpfxuvs"/></g><path class="jm-26ebop"/></g>`,
		"fallback": "kineticons:circle-arrow-out-up-right-filled",
	});
}

export default Component;
