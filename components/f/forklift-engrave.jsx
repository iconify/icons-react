import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/y/y31e3rbhg.css';
import '../../css/l/loxm_fz2r.css';
import '../../css/h/hrvh0onfv.css';
import '../../css/d/d522n2_pz.css';
import '../../css/i/i2oksccgs.css';
import '../../css/n/nq0o7zbep.css';
import '../../css/m/mi4tsubjc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="wm-k y31e3rbhg"/><path class="loxm_fz2r wm-a"/><path class="hrvh0onfv wm-shadow"/><path class="d522n2_pz wm-k"/><path class="i2oksccgs wm-k"/><path class="nq0o7zbep wm-k"/><path class="mi4tsubjc wm-a"/></g>`,
		"fallback": "withicons:forklift-engrave",
	});
}

export default Component;
