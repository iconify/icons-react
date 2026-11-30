import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/n/nl2mzbr7a.css';
import '../../css/h/h47rubc_m.css';
import '../../css/s/sotlhqbdh.css';
import '../../css/b/bsk8z-3rm.css';
import '../../css/a/a-nmdml3a.css';
import '../../css/z/z2cu1n7fz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGqNqHVxCe" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="nl2mzbr7a"/><path class="h47rubc_m"/><path class="sotlhqbdh"/><path class="bsk8z-3rm"/></mask><g mask="url(#SVGqNqHVxCe)"><path class="a-nmdml3a"/><path class="z2cu1n7fz"/></g></g>`,
		"fallback": "kineticons:gamepad-simple-filled",
	});
}

export default Component;
