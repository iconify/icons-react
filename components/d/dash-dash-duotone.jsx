import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/k/k_p-q-bxo.css';
import '../../css/x/xsnu1-8nb.css';
import '../../css/z/zfmu1kbqn.css';
import '../../css/h/h9d1x61le.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="k_p-q-bxo"/><path class="xsnu1-8nb"/></g><path class="zfmu1kbqn"/><path class="h9d1x61le"/></g>`,
		"fallback": "fmicon:dash-dash-duotone",
	});
}

export default Component;
