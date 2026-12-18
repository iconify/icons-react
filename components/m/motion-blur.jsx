import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kcpr81b4i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="kcpr81b4i"/><line x1="5" x2="9.75" y1="7.5" y2="7.5"/><line x1="2.75" x2="7.25" y1="12" y2="12"/><line x1="5" x2="9.75" y1="16.5" y2="16.5"/></g>`,
		"fallback": "nodo:motion-blur",
	});
}

export default Component;
