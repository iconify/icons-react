import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/in1dviszv.css';
import '../../css/x/xvp26gbsr.css';
import '../../css/s/skh2cfh_k.css';
import '../../css/p/pu_3l5pjw.css';
import '../../css/h/hxovmhbeu.css';
import '../../css/c/ciwkdcbpl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="in1dviszv"><path class="xvp26gbsr"/><path class="skh2cfh_k"/><path class="pu_3l5pjw"/><path class="hxovmhbeu"/><path class="ciwkdcbpl"/></g>`,
		"fallback": "fmicon:ankr-ankr-broken",
	});
}

export default Component;
