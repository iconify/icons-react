import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/ogpop3d5c.css';
import '../../css/p/pmrj36b7t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ogpop3d5c"/><path class="pmrj36b7t"/><line x1="12" x2="12" y1="12" y2="20.75"/></g>`,
		"fallback": "nodo:symbol-method",
	});
}

export default Component;
