import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/o-v0xgb_a.css';
import '../../css/z/zqf_mokug.css';
import '../../css/x/xhoh5ub6f.css';
import '../../css/d/dgliajbvs.css';
import '../../css/w/w1wsb1_gf.css';
import '../../css/b/b80c96bsi.css';
import '../../css/g/g4td2co3a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="o-v0xgb_a"/><path class="zqf_mokug"/><path class="xhoh5ub6f"/><path class="dgliajbvs"/><path class="w1wsb1_gf"/><path class="b80c96bsi"/><path class="g4td2co3a"/></g>`,
		"fallback": "kineticons:partly-sunny-filled",
	});
}

export default Component;
