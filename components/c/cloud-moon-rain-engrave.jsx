import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/r/r0kwh_nzx.css';
import '../../css/m/m0913fb1z.css';
import '../../css/t/tucdj7bkz.css';
import '../../css/s/swgdf57nv.css';
import '../../css/m/m9-4k6y9w.css';
import '../../css/r/refcjj92h.css';
import '../../css/d/dkfws9ftw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="r0kwh_nzx wm-k"/><path class="m0913fb1z wm-a"/><path class="tucdj7bkz wm-s"/><path class="swgdf57nv wm-shadow"/><path class="m9-4k6y9w wm-k"/><path class="refcjj92h wm-a"/><path class="dkfws9ftw wm-s"/></g>`,
		"fallback": "withicons:cloud-moon-rain-engrave",
	});
}

export default Component;
