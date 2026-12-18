import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/o28c7uqir.css';
import '../../css/s/s36iwwbpf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="o28c7uqir"/><line x1="12" x2="12" y1="12.5" y2="20.5"/><line x1="8" x2="16" y1="20.5" y2="20.5"/><path class="s36iwwbpf"/></g>`,
		"fallback": "nodo:fragile",
	});
}

export default Component;
