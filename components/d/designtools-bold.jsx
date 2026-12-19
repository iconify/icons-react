import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/v824qxp5i.css';
import '../../css/t/tq90izbzj.css';
import '../../css/v/vokr6-csm.css';
import '../../css/o/o_zxxfb2k.css';
import '../../css/q/qx4oeoiik.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="v824qxp5i"/><path class="tq90izbzj"/><path class="vokr6-csm"/><path class="o_zxxfb2k"/><path class="qx4oeoiik"/></g>`,
		"fallback": "fmicon:designtools-bold",
	});
}

export default Component;
