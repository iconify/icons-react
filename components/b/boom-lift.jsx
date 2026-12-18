import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/w-wub6bcc.css';
import '../../css/d/dx89usuwx.css';
import '../../css/o/oc1tp6b_y.css';
import '../../css/l/lr5qpv-fy.css';
import '../../css/z/zi9cc4ymk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="w-wub6bcc"/><circle class="dx89usuwx"/><circle class="oc1tp6b_y"/><path class="lr5qpv-fy"/><circle class="zi9cc4ymk"/></g>`,
		"fallback": "nodo:boom-lift",
	});
}

export default Component;
