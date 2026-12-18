import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bobzq2b4h.css';
import '../../css/p/phcxduv1v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="bobzq2b4h"/><line x1="8" x2="16" y1="3.5" y2="3.5"/><path class="phcxduv1v"/></g>`,
		"fallback": "nodo:test-pass",
	});
}

export default Component;
