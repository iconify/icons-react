import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dqas5ce8h.css';
import '../../css/r/rmwsubc5r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="dqas5ce8h"/><path class="rmwsubc5r"/><line x1="10" x2="14" y1="3" y2="3"/><line x1="12" x2="12" y1="3" y2="6"/><line x1="12" x2="12" y1="13.5" y2="10"/></g>`,
		"fallback": "nodo:timer-reset",
	});
}

export default Component;
