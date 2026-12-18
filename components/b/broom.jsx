import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/z/z_0ccxbke.css';
import '../../css/p/pv_dadxmp.css';
import '../../css/q/qx__f-i5u.css';
import '../../css/a/a-34xemrf.css';
import '../../css/v/vc1dz3yba.css';
import '../../css/k/kngkrjd_d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="z_0ccxbke"/><path class="pv_dadxmp"/><path class="qx__f-i5u"/><path class="a-34xemrf"/><path class="vc1dz3yba"/><path class="kngkrjd_d"/></g>`,
		"fallback": "biskit:broom",
	});
}

export default Component;
