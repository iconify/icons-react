import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/b6mz7sbwk.css';
import '../../css/m/mrosvgbrf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="b6mz7sbwk"/><line x1="8" x2="8" y1="3" y2="7"/><line x1="12" x2="12" y1="3" y2="7"/><line x1="16" x2="16" y1="3" y2="7"/><path class="mrosvgbrf"/><line x1="8" x2="16" y1="10.5" y2="10.5"/><line x1="8" x2="13" y1="13.5" y2="13.5"/></g>`,
		"fallback": "nodo:desk-calendar",
	});
}

export default Component;
