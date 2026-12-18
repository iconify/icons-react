import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/pw-hcvbfg.css';
import '../../css/l/llw1wt2fm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="pw-hcvbfg"/><line x1="10.5" x2="10.5" y1="12.75" y2="14.5"/><line x1="14" x2="14" y1="13" y2="14.5"/><line x1="17.5" x2="17.5" y1="13" y2="14.5"/><path class="llw1wt2fm"/></g>`,
		"fallback": "nodo:hand-horns",
	});
}

export default Component;
