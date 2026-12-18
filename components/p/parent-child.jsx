import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/v-2iygbgq.css';
import '../../css/g/gcmpfpb3s.css';
import '../../css/v/v9ujpzbis.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="v-2iygbgq"/><circle class="gcmpfpb3s"/><path class="v9ujpzbis"/></g>`,
		"fallback": "nodo:parent-child",
	});
}

export default Component;
