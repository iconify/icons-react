import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/y9uy88brp.css';
import '../../css/y/yamg4jbks.css';
import '../../css/u/u4_561ami.css';
import '../../css/a/a9xn7rbpz.css';
import '../../css/r/r1-8bkbjn.css';
import '../../css/w/wxxwbnbty.css';
import '../../css/p/pr6qwabdz.css';
import '../../css/a/ae6bgmbeg.css';
import '../../css/w/wwdsrxfpu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="y9uy88brp"/><path class="yamg4jbks"/><path class="u4_561ami"/><path class="a9xn7rbpz"/></g><path class="r1-8bkbjn"/><path class="wxxwbnbty"/><path class="pr6qwabdz"/><path class="ae6bgmbeg"/><path class="wwdsrxfpu"/></g>`,
		"fallback": "fmicon:money-tick-duotone",
	});
}

export default Component;
