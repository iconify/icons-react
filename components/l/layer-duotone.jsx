import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/m/mfkbj3byg.css';
import '../../css/g/gr2zdlwph.css';
import '../../css/j/je6zq0ydt.css';
import '../../css/j/jom6r7u_z.css';
import '../../css/x/xbt_ikgjk.css';
import '../../css/b/bd5cbkmti.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="mfkbj3byg"/><path class="gr2zdlwph"/><path class="je6zq0ydt"/></g><path class="jom6r7u_z"/><path class="xbt_ikgjk"/><path class="bd5cbkmti"/></g>`,
		"fallback": "fmicon:layer-duotone",
	});
}

export default Component;
