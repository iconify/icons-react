import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/v-ddu-1ck.css';
import '../../css/v/vhja5b9pi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="v-ddu-1ck"/><path class="vhja5b9pi"/></g>`,
		"fallback": "siunta:pickup-store",
	});
}

export default Component;
