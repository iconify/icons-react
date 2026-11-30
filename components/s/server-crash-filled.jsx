import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/v/v2_3-pk8d.css';
import '../../css/l/l_v3mer7v.css';
import '../../css/l/l0wj_-i4r.css';
import '../../css/v/vg25nebge.css';
import '../../css/k/kz__2acet.css';
import '../../css/s/sdvks-hmn.css';
import '../../css/k/kq06xmb4f.css';
import '../../css/v/v9f42xbeo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGnjp5lcJD" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="v2_3-pk8d"/><path class="l_v3mer7v"/><path class="l0wj_-i4r"/></mask><mask id="SVGYjMVVbKO" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="vg25nebge"/></mask><g mask="url(#SVGnjp5lcJD)"><path class="kz__2acet"/></g><path class="sdvks-hmn"/><path class="kq06xmb4f"/><g mask="url(#SVGYjMVVbKO)"><path class="v9f42xbeo"/></g></g>`,
		"fallback": "kineticons:server-crash-filled",
	});
}

export default Component;
