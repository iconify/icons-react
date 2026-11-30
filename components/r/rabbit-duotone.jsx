import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/u5x9cx7uw.css';
import '../../css/p/pky09qm-w.css';
import '../../css/y/y6e3kecwn.css';
import '../../css/p/pi8901bqe.css';
import '../../css/g/gadday9bn.css';
import '../../css/b/bqq16114t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="u5x9cx7uw"/><path class="pky09qm-w"/><path class="y6e3kecwn"/><path class="pi8901bqe"/><path class="gadday9bn"/><path class="bqq16114t"/></g>`,
		"fallback": "kineticons:rabbit-duotone",
	});
}

export default Component;
