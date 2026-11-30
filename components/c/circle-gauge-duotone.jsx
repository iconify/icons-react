import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/eg64cpb2g.css';
import '../../css/w/wzbtc512b.css';
import '../../css/r/ry8v7ffhn.css';
import '../../css/n/nqrvro0uy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="eg64cpb2g"/><path class="wzbtc512b"/><path class="ry8v7ffhn"/><path class="wzbtc512b"/><path class="nqrvro0uy"/></g>`,
		"fallback": "kineticons:circle-gauge-duotone",
	});
}

export default Component;
