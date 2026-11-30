import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/g/gxw93jysw.css';
import '../../css/j/jfw7kxoem.css';
import '../../css/h/h541i3b2f.css';
import '../../css/t/ttw99n7yd.css';
import '../../css/u/uwo_1614e.css';
import '../../css/g/gnqz-2njr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG82Za5c6A" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="gxw93jysw"/></mask><mask id="SVGrxnNDuHs" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="jfw7kxoem"/></mask><g mask="url(#SVG82Za5c6A)"><path class="h541i3b2f"/></g><path class="ttw99n7yd"/><g mask="url(#SVGrxnNDuHs)"><path class="uwo_1614e"/></g><path class="gnqz-2njr"/></g>`,
		"fallback": "kineticons:mouse-pointer-2-off-filled",
	});
}

export default Component;
