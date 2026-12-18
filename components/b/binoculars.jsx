import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/uavstsbod.css';
import '../../css/n/ndvehac9l.css';
import '../../css/m/mpmupos2x.css';
import '../../css/l/lbnarrbon.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="uavstsbod"/><circle class="ndvehac9l"/><path class="mpmupos2x"/><circle class="lbnarrbon"/><line x1="10" x2="14" y1="10" y2="10"/></g>`,
		"fallback": "nodo:binoculars",
	});
}

export default Component;
