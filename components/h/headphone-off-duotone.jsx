import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/kn46-kb4r.css';
import '../../css/m/m2pb_67yu.css';
import '../../css/s/s8-s61bjk.css';
import '../../css/q/qx-ox88ik.css';
import '../../css/w/wsm05sbrg.css';
import '../../css/j/j-ovddc3o.css';
import '../../css/b/bxnlxrsip.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/v/vfatv1q-e.css';
import '../../css/i/ieo6kn84w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="kn46-kb4r"/><path class="m2pb_67yu"/><path class="s8-s61bjk"/><path class="qx-ox88ik"/><path class="wsm05sbrg"/><path class="j-ovddc3o"/><path class="bxnlxrsip"/><path class="sxs-rfblv"/><path class="vfatv1q-e"/><path class="ieo6kn84w"/></g>`,
		"fallback": "kineticons:headphone-off-duotone",
	});
}

export default Component;
