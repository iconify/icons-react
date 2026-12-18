import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lcnabu04m.css';
import '../../css/f/f2ti84b3h.css';
import '../../css/t/t2eladc3k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="lcnabu04m"/><path class="f2ti84b3h"/><circle class="t2eladc3k"/><line x1="2.75" x2="21.25" y1="19.75" y2="19.75"/></g>`,
		"fallback": "nodo:dunes",
	});
}

export default Component;
