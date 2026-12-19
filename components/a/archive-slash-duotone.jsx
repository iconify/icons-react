import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/a/agr1jopnp.css';
import '../../css/k/kvqp2_bqx.css';
import '../../css/q/q-l93-bwv.css';
import '../../css/n/nj5_1jday.css';
import '../../css/d/dhdxzcccw.css';
import '../../css/x/xd6tcubat.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="agr1jopnp"/><path class="kvqp2_bqx"/><path class="q-l93-bwv"/></g><path class="nj5_1jday"/><path class="dhdxzcccw"/><path class="xd6tcubat"/></g>`,
		"fallback": "fmicon:archive-slash-duotone",
	});
}

export default Component;
