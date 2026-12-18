import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/uf1t2nivg.css';
import '../../css/h/hxfdokbbi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="uf1t2nivg"/><line x1="5" x2="5" y1="16.75" y2="20.5"/><path class="hxfdokbbi"/></g>`,
		"fallback": "nodo:gateway",
	});
}

export default Component;
