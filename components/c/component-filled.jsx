import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/a2rec87_x.css';
import '../../css/f/fb7c6pbnp.css';
import '../../css/r/r8c0q8b_k.css';
import '../../css/z/zjxaje74m.css';
import '../../css/l/ldhnnmleu.css';
import '../../css/r/rltcwwbsd.css';
import '../../css/g/gnzsl5nyp.css';
import '../../css/d/dse53k6rb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="a2rec87_x"/><path class="fb7c6pbnp"/><path class="r8c0q8b_k"/><path class="zjxaje74m"/><path class="ldhnnmleu"/><path class="rltcwwbsd"/><path class="gnzsl5nyp"/><path class="dse53k6rb"/></g>`,
		"fallback": "kineticons:component-filled",
	});
}

export default Component;
