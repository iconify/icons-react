import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/yly2b1brz.css';
import '../../css/r/r2o0_9b8a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="yly2b1brz"/><line x1="13.25" x2="21" y1="20.5" y2="20.5"/><path class="r2o0_9b8a"/></g>`,
		"fallback": "nodo:tsunami",
	});
}

export default Component;
