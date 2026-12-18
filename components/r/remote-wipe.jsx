import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/riw66n7ac.css';
import '../../css/g/gk7witbhk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="riw66n7ac"/><line x1="7" x2="10.5" y1="11.5" y2="15"/><line x1="10.5" x2="7" y1="11.5" y2="15"/><path class="gk7witbhk"/></g>`,
		"fallback": "nodo:remote-wipe",
	});
}

export default Component;
