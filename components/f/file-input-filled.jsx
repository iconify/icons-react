import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/c/ckmuszbxy.css';
import '../../css/s/s4kn9j1rp.css';
import '../../css/l/lievjobxi.css';
import '../../css/p/pfqju4b4u.css';
import '../../css/m/m_gy07b_m.css';
import '../../css/u/u-97tobaz.css';
import '../../css/i/irucmk9ur.css';
import '../../css/q/qdv8dcckf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGTTMmmeYX" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="ckmuszbxy"/><path class="s4kn9j1rp"/><path class="lievjobxi"/></mask><mask id="SVGyw5MCNvJ" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="pfqju4b4u"/></mask><g mask="url(#SVGTTMmmeYX)"><path class="m_gy07b_m"/></g><path class="u-97tobaz"/><g mask="url(#SVGyw5MCNvJ)"><path class="irucmk9ur"/></g><g mask="url(#SVGyw5MCNvJ)"><path class="qdv8dcckf"/></g></g>`,
		"fallback": "kineticons:file-input-filled",
	});
}

export default Component;
