import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/y/y8g7awb7j.css';
import '../../css/e/ecwj9fbpr.css';
import '../../css/s/s66ts4bzu.css';
import '../../css/u/uffxhkb1z.css';
import '../../css/c/c9d511bhy.css';
import '../../css/i/ivo66eb1p.css';
import '../../css/n/n268ihbam.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGQFBPIeEI" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="y8g7awb7j"/><path class="ecwj9fbpr"/></mask><mask id="SVGyrs1mbKS" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="s66ts4bzu"/></mask><g mask="url(#SVGQFBPIeEI)"><path class="uffxhkb1z"/></g><g mask="url(#SVGyrs1mbKS)"><path class="c9d511bhy"/></g><g mask="url(#SVGyrs1mbKS)"><path class="ivo66eb1p"/></g><path class="n268ihbam"/></g>`,
		"fallback": "kineticons:import-filled",
	});
}

export default Component;
