import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zmdvl4bfg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zmdvl4bfg"/><line x1="12" x2="12" y1="8.5" y2="15.5"/><line x1="8.5" x2="15.5" y1="12" y2="12"/></g>`,
		"fallback": "nodo:data-saver",
	});
}

export default Component;
