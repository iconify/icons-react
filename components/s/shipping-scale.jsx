import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/ql5eq0fqi.css';
import '../../css/n/n9id0jb4g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ql5eq0fqi"/><line x1="12" x2="12" y1="5" y2="8"/><line x1="4" x2="20" y1="14" y2="14"/><line x1="12" x2="12" y1="14" y2="16.5"/><rect class="n9id0jb4g"/><line x1="14.5" x2="17.5" y1="18.75" y2="18.75"/></g>`,
		"fallback": "nodo:shipping-scale",
	});
}

export default Component;
