import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/keo5smpta.css';
import '../../css/f/fnuofog1e.css';
import '../../css/k/kz9qc0sgp.css';
import '../../css/o/ofw_rqavy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="keo5smpta"/><path class="fnuofog1e"/><circle class="kz9qc0sgp"/><path class="ofw_rqavy"/></g>`,
		"fallback": "nodo:human-in-the-loop",
	});
}

export default Component;
