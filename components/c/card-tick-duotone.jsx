import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/c/c339gnbrr.css';
import '../../css/m/mkrn8lbjm.css';
import '../../css/g/glr0an2xo.css';
import '../../css/m/mn373wb9e.css';
import '../../css/i/i8-whdbmv.css';
import '../../css/f/f4bsrgb5i.css';
import '../../css/r/r3l998bsg.css';
import '../../css/w/w8p8xizqy.css';
import '../../css/k/kj131-b6d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="c339gnbrr"/><path class="mkrn8lbjm"/><path class="glr0an2xo"/><path class="mn373wb9e"/></g><path class="i8-whdbmv"/><path class="f4bsrgb5i"/><path class="r3l998bsg"/><path class="w8p8xizqy"/><path class="kj131-b6d"/></g>`,
		"fallback": "fmicon:card-tick-duotone",
	});
}

export default Component;
