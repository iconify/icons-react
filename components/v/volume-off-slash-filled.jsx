import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/u/uo2gp_b6b.css';
import '../../css/w/wga_yybac.css';
import '../../css/w/wni9b1baj.css';
import '../../css/a/aholjsb-f.css';
import '../../css/s/sgtw9mbdc.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/y/yw3uwm42m.css';
import '../../css/o/oplcubbkw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGoGiFHeQK" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="uo2gp_b6b"/></mask><mask id="SVGb02Vhbty" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="wga_yybac"/></mask><g mask="url(#SVGoGiFHeQK)"><path class="wni9b1baj"/></g><path class="aholjsb-f"/><path class="sgtw9mbdc"/><g mask="url(#SVGb02Vhbty)"><path class="sxs-rfblv"/></g><path class="yw3uwm42m"/><path class="oplcubbkw"/></g>`,
		"fallback": "kineticons:volume-off-slash-filled",
	});
}

export default Component;
