import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/g/gzwiu34fo.css';
import '../../css/q/q1b04_bmb.css';
import '../../css/l/ldhy71dwv.css';
import '../../css/b/bhgkydq8l.css';
import '../../css/p/pmuiqo95v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG4nRambpA" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="gzwiu34fo"/></mask><g mask="url(#SVG4nRambpA)"><path class="q1b04_bmb"/></g><path class="ldhy71dwv"/><path class="bhgkydq8l"/><path class="pmuiqo95v"/></g>`,
		"fallback": "kineticons:bed-filled",
	});
}

export default Component;
