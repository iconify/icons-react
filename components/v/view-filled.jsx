import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/x/x-4au9b7i.css';
import '../../css/q/qj1axwypc.css';
import '../../css/x/xucbqc1sy.css';
import '../../css/w/wwg80xr7z.css';
import '../../css/e/e9mpo0bmd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGknyOdceg" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="x-4au9b7i"/></mask><g mask="url(#SVGknyOdceg)"><path class="qj1axwypc"/><path class="xucbqc1sy"/></g><path class="wwg80xr7z"/><path class="e9mpo0bmd"/></g>`,
		"fallback": "kineticons:view-filled",
	});
}

export default Component;
