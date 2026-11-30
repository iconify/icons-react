import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/w/wa09j2ocj.css';
import '../../css/q/q_m2xzfit.css';
import '../../css/h/ht2ilyb_h.css';
import '../../css/k/kgugacbda.css';
import '../../css/m/mhemkvj0k.css';
import '../../css/q/qbd7gs0lw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGMDSHOcbp" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="wa09j2ocj"/><path class="q_m2xzfit"/></mask><g mask="url(#SVGMDSHOcbp)"><path class="ht2ilyb_h"/></g><path class="kgugacbda"/><path class="mhemkvj0k"/><path class="qbd7gs0lw"/></g>`,
		"fallback": "kineticons:battery-plus-filled",
	});
}

export default Component;
