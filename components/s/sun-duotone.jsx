import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/c/c-is5pb0b.css';
import '../../css/x/xhoh5ub6f.css';
import '../../css/i/i_5ai5b-y.css';
import '../../css/d/dgliajbvs.css';
import '../../css/v/vz-5uvplk.css';
import '../../css/h/hm0k6vjes.css';
import '../../css/w/w1wsb1_gf.css';
import '../../css/d/dlpmkxb-e.css';
import '../../css/b/b80c96bsi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="c-is5pb0b"/><path class="xhoh5ub6f"/><path class="i_5ai5b-y"/><path class="dgliajbvs"/><path class="vz-5uvplk"/><path class="hm0k6vjes"/><path class="w1wsb1_gf"/><path class="dlpmkxb-e"/><path class="b80c96bsi"/></g>`,
		"fallback": "kineticons:sun-duotone",
	});
}

export default Component;
