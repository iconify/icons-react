import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n_cyjh5hd.css';
import '../../css/f/f-gkwqbhf.css';
import '../../css/k/k7gk39foq.css';
import '../../css/m/m14x8bbbk.css';
import '../../css/g/g6ufl2-es.css';
import '../../css/c/c_cvvu0vo.css';
import '../../css/c/cs6_dfbed.css';
import '../../css/z/z4o11r8vb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n_cyjh5hd"><path class="f-gkwqbhf"/><path class="k7gk39foq"/><path class="m14x8bbbk"/><path class="g6ufl2-es"/><path class="c_cvvu0vo"/><path class="cs6_dfbed"/><path class="z4o11r8vb"/></g>`,
		"fallback": "fmicon:house-broken",
	});
}

export default Component;
