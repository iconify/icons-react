import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/r-rt0smax.css';
import '../../css/l/lcgbj077i.css';
import '../../css/t/t19t_9jqi.css';
import '../../css/e/etj516bhm.css';
import '../../css/w/wtotm335j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="r-rt0smax"/><path class="lcgbj077i"/><circle class="t19t_9jqi"/><circle class="etj516bhm"/><path class="wtotm335j"/></g>`,
		"fallback": "nodo:file-music",
	});
}

export default Component;
