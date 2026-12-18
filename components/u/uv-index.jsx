import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/b36niz7vv.css';
import '../../css/z/zpya4ftec.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="b36niz7vv"/><line x1="16" x2="17" y1="7.75" y2="7.75"/><line x1="14.83" x2="15.54" y1="10.58" y2="11.29"/><line x1="12" x2="12" y1="11.75" y2="12.75"/><line x1="9.17" x2="8.46" y1="10.58" y2="11.29"/><line x1="8" x2="7" y1="7.75" y2="7.75"/><line x1="9.17" x2="8.46" y1="4.92" y2="4.21"/><line x1="12" x2="12" y1="3.75" y2="2.75"/><line x1="14.83" x2="15.54" y1="4.92" y2="4.21"/><path class="zpya4ftec"/></g>`,
		"fallback": "nodo:uv-index",
	});
}

export default Component;
