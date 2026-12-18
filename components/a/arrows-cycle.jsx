import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qic2gemcg.css';
import '../../css/u/u2r_hsiae.css';
import '../../css/g/gxz2m4boe.css';
import '../../css/s/s6clicnsp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qic2gemcg"/><path class="u2r_hsiae"/><path class="gxz2m4boe"/><path class="s6clicnsp"/></g>`,
		"fallback": "nodo:arrows-cycle",
	});
}

export default Component;
