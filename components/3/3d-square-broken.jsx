import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/imb1_vbcb.css';
import '../../css/m/mos8oxbot.css';
import '../../css/c/cqm35ob4n.css';
import '../../css/g/g6uf5kb_t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="imb1_vbcb"/><path class="mos8oxbot"/><path class="cqm35ob4n"/><path class="g6uf5kb_t"/></g>`,
		"fallback": "fmicon:3d-square-broken",
	});
}

export default Component;
