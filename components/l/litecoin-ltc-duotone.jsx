import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yovohjbid.css';
import '../../css/m/m4_vcgbhq.css';
import '../../css/a/axd_qcksq.css';
import '../../css/j/jlz8gpbgf.css';
import '../../css/v/v-m7hiw6u.css';
import '../../css/b/bh1v72iad.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yovohjbid"/><path class="m4_vcgbhq"/><path class="axd_qcksq"/></g><path class="jlz8gpbgf"/><path class="v-m7hiw6u"/><path class="bh1v72iad"/></g>`,
		"fallback": "fmicon:litecoin-ltc-duotone",
	});
}

export default Component;
