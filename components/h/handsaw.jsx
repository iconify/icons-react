import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/swfa6byma.css';
import '../../css/u/uhs9cob_v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="swfa6byma"/><rect class="uhs9cob_v"/><line x1="17.5" x2="17.5" y1="8.5" y2="13"/></g>`,
		"fallback": "nodo:handsaw",
	});
}

export default Component;
