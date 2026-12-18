import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zpw7dy2wc.css';
import '../../css/r/rfmv_fndn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zpw7dy2wc"/><line x1="11.5" x2="11.5" y1="7.5" y2="5"/><line x1="17.5" x2="17.5" y1="7.5" y2="5"/><line x1="7.5" x2="5" y1="11.5" y2="11.5"/><line x1="7.5" x2="5" y1="17.5" y2="17.5"/><path class="rfmv_fndn"/><line x1="3" x2="21" y1="3" y2="21"/></g>`,
		"fallback": "nodo:guides-off",
	});
}

export default Component;
