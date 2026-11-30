import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/uby31ssqk.css';
import '../../css/k/k8ykhxzwt.css';
import '../../css/f/fmip-lb7n.css';
import '../../css/u/u-hmh_b8z.css';
import '../../css/i/iirov5b9y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="uby31ssqk"/><path class="k8ykhxzwt"/><path class="fmip-lb7n"/><path class="u-hmh_b8z"/><path class="iirov5b9y"/></g>`,
		"fallback": "kineticons:anvil",
	});
}

export default Component;
