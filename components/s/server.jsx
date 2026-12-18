import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/h01tyzbfu.css';
import '../../css/x/x_b5t17bj.css';
import '../../css/h/hs3sqdnkg.css';
import '../../css/w/wssdcbbwf.css';
import '../../css/d/dyt6j8bom.css';
import '../../css/k/kd3m2bcnb.css';
import '../../css/t/twvrofb6y.css';
import '../../css/g/ga92lbchh.css';
import '../../css/s/s-3fbdc0c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="h01tyzbfu"><path class="x_b5t17bj"/><path class="hs3sqdnkg"/><path class="wssdcbbwf"/><path class="dyt6j8bom"/><path class="kd3m2bcnb"/><path class="twvrofb6y"/><path class="ga92lbchh"/><path class="s-3fbdc0c"/></g>`,
		"fallback": "biskit:server",
	});
}

export default Component;
