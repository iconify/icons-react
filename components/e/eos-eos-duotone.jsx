import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/h/hoadj3nds.css';
import '../../css/q/qfz26kfzo.css';
import '../../css/g/gfwsbyb3x.css';
import '../../css/p/pfb7stfzn.css';
import '../../css/b/bj72v-bkt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="hoadj3nds"/><path class="qfz26kfzo"/><path class="gfwsbyb3x"/></g><path class="pfb7stfzn"/><path class="bj72v-bkt"/></g>`,
		"fallback": "fmicon:eos-eos-duotone",
	});
}

export default Component;
