import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/i/idh23e2xe.css';
import '../../css/c/c5u9yj_ud.css';
import '../../css/y/y22nz537c.css';
import '../../css/o/oo_xipb4v.css';
import '../../css/g/gmcohr50o.css';
import '../../css/s/sie35-6xv.css';
import '../../css/z/zd8k8laxx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="idh23e2xe"/><path class="c5u9yj_ud wm-k"/><path class="wm-a y22nz537c"/><path class="oo_xipb4v wm-s"/><path class="gmcohr50o wm-k"/><path class="sie35-6xv wm-a"/><path class="wm-s zd8k8laxx"/></g>`,
		"fallback": "withicons:trash-x-sketch",
	});
}

export default Component;
