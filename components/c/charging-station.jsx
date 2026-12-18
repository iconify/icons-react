import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kkodiacys.css';
import '../../css/l/lcpiukbih.css';
import '../../css/e/e3b8olb_a.css';
import '../../css/g/gy-29-4dl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="kkodiacys"/><rect class="lcpiukbih"/><rect class="e3b8olb_a"/><path class="gy-29-4dl"/></g>`,
		"fallback": "nodo:charging-station",
	});
}

export default Component;
