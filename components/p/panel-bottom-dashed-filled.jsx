import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/u/uq1_eq8-w.css';
import '../../css/c/cxghz2b2u.css';
import '../../css/q/qtkj-eb4u.css';
import '../../css/k/k3yxid09k.css';
import '../../css/m/m0w9ellyr.css';
import '../../css/i/irrffbcbq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGatjhmdoD" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="uq1_eq8-w"/><path class="cxghz2b2u"/><path class="qtkj-eb4u"/><path class="k3yxid09k"/></mask><g mask="url(#SVGatjhmdoD)"><path class="m0w9ellyr"/><path class="irrffbcbq"/></g></g>`,
		"fallback": "kineticons:panel-bottom-dashed-filled",
	});
}

export default Component;
