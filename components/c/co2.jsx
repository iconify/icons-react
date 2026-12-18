import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/mqw8uz7hw.css';
import '../../css/x/x-vx3s9rn.css';
import '../../css/y/yzp4hsbwc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="mqw8uz7hw"/><circle class="x-vx3s9rn"/><path class="yzp4hsbwc"/></g>`,
		"fallback": "nodo:co2",
	});
}

export default Component;
