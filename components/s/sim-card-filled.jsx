import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/r/rkmoek4bw.css';
import '../../css/u/udh222m9i.css';
import '../../css/w/wnnyisb1t.css';
import '../../css/n/nddhznbve.css';
import '../../css/m/m_vnfsbta.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGCLMAQeSf" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="rkmoek4bw"/><path class="udh222m9i"/><path class="wnnyisb1t"/></mask><g mask="url(#SVGCLMAQeSf)"><path class="nddhznbve"/><path class="m_vnfsbta"/></g></g>`,
		"fallback": "kineticons:sim-card-filled",
	});
}

export default Component;
