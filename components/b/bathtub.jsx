import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qb07acbtt.css';
import '../../css/l/l_vmin4rb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qb07acbtt"/><line x1="3" x2="21" y1="12" y2="12"/><line x1="7.5" x2="6.5" y1="18.5" y2="20.75"/><line x1="16.5" x2="17.5" y1="18.5" y2="20.75"/><path class="l_vmin4rb"/></g>`,
		"fallback": "nodo:bathtub",
	});
}

export default Component;
