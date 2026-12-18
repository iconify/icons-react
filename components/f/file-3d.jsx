import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/r-rt0smax.css';
import '../../css/t/t4pwr-bsp.css';
import '../../css/q/qhdvblbri.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="r-rt0smax"/><path class="t4pwr-bsp"/><path class="qhdvblbri"/></g>`,
		"fallback": "nodo:file-3d",
	});
}

export default Component;
