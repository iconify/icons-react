import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/dwn_ddcvb.css';
import '../../css/v/vp2yc9bdx.css';
import '../../css/b/b-acoqboj.css';
import '../../css/c/csjc6bb-i.css';
import '../../css/y/y0i659bjt.css';
import '../../css/g/g-pndgz7k.css';
import '../../css/s/sxs-rfblv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="dwn_ddcvb"/><path class="vp2yc9bdx"/><path class="b-acoqboj"/><path class="csjc6bb-i"/><path class="y0i659bjt"/><path class="g-pndgz7k"/><path class="sxs-rfblv"/></g>`,
		"fallback": "kineticons:globe-off",
	});
}

export default Component;
