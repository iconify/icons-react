import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/os7_yv9mf.css';
import '../../css/s/spapblb_s.css';
import '../../css/k/kl2x9obnz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="os7_yv9mf"/><circle class="spapblb_s"/><path class="kl2x9obnz"/></g>`,
		"fallback": "nodo:geotag",
	});
}

export default Component;
