import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/v-ddu-1ck.css';
import '../../css/l/l0-vcccpp.css';
import '../../css/v/vdt1k6cfc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="v-ddu-1ck"/><rect class="l0-vcccpp"/><path class="vdt1k6cfc"/></g>`,
		"fallback": "siunta:pickup-point",
	});
}

export default Component;
