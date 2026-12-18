import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zhjydmbjk.css';
import '../../css/t/tzkr5tmgz.css';
import '../../css/g/gtx1rbc4g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="zhjydmbjk"/><path class="tzkr5tmgz"/><line x1="13" x2="17.5" y1="11.75" y2="11.75"/><path class="gtx1rbc4g"/><line x1="13" x2="17.5" y1="16.5" y2="16.5"/></g>`,
		"fallback": "nodo:packing-list",
	});
}

export default Component;
