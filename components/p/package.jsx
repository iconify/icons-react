import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/beoo24rvx.css';
import '../../css/e/e6cof8a_b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="beoo24rvx"/><path class="e6cof8a_b"/><line x1="12" x2="12" y1="12" y2="21"/><line x1="8" x2="16" y1="5.25" y2="9.75"/></g>`,
		"fallback": "nodo:package",
	});
}

export default Component;
