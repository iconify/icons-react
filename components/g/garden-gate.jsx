import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lzn3f_pzn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="lzn3f_pzn"/><line x1="7.75" x2="16.25" y1="13.25" y2="13.25"/><line x1="7.75" x2="16.25" y1="18" y2="18"/><line x1="7.75" x2="7.75" y1="11.5" y2="20.5"/><line x1="12" x2="12" y1="11.5" y2="20.5"/><line x1="16.25" x2="16.25" y1="11.5" y2="20.5"/></g>`,
		"fallback": "nodo:garden-gate",
	});
}

export default Component;
