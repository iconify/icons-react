import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/s/s707cmb7d.css';
import '../../css/f/fh22_6bue.css';
import '../../css/n/n6nvdt0uo.css';
import '../../css/r/rv6yytb7w.css';
import '../../css/u/u51ltkb7j.css';
import '../../css/u/u88j7fb3c.css';
import '../../css/i/iqfqm_7io.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGCcEdMcsx" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="s707cmb7d"/><path class="fh22_6bue"/></mask><mask id="SVGxLHVncUa" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="n6nvdt0uo"/></mask><g mask="url(#SVGCcEdMcsx)"><path class="rv6yytb7w"/></g><path class="u51ltkb7j"/><g mask="url(#SVGxLHVncUa)"><path class="u88j7fb3c"/></g><g mask="url(#SVGxLHVncUa)"><path class="iqfqm_7io"/></g></g>`,
		"fallback": "kineticons:filter-x-filled",
	});
}

export default Component;
