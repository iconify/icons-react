import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/c/cvypgzfjh.css';
import '../../css/u/u1ugh-t2o.css';
import '../../css/g/g5fo3rhkx.css';
import '../../css/l/l_y0a1gja.css';
import '../../css/i/ip0pmebwh.css';
import '../../css/r/r5a8wgb0t.css';
import '../../css/l/l3_ham1ga.css';
import '../../css/x/x_rzr4yfw.css';
import '../../css/s/sx0wadbxf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="cvypgzfjh"/><path class="u1ugh-t2o"/><path class="g5fo3rhkx"/></g><path class="l_y0a1gja"/><path class="ip0pmebwh"/><path class="r5a8wgb0t"/><path class="l3_ham1ga"/><path class="x_rzr4yfw"/><path class="sx0wadbxf"/></g>`,
		"fallback": "fmicon:video-tick-duotone",
	});
}

export default Component;
