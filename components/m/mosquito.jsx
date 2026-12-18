import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/nofo97n0p.css';
import '../../css/g/g815fxa4m.css';
import '../../css/e/em9nilnhk.css';
import '../../css/f/flbr1xbds.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="nofo97n0p"/><circle class="g815fxa4m"/><line x1="12" x2="12" y1="2.75" y2="6.25"/><path class="em9nilnhk"/><path class="flbr1xbds"/></g>`,
		"fallback": "nodo:mosquito",
	});
}

export default Component;
