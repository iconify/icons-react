import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bobzq2b4h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="bobzq2b4h"/><line x1="8" x2="16" y1="3.5" y2="3.5"/><line x1="10.25" x2="13.75" y1="13.25" y2="16.75"/><line x1="13.75" x2="10.25" y1="13.25" y2="16.75"/></g>`,
		"fallback": "nodo:test-fail",
	});
}

export default Component;
