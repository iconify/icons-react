import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/u4jhh8bha.css';
import '../../css/u/uxjw-nbma.css';
import '../../css/u/u782pnb2p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="u4jhh8bha"/><rect class="uxjw-nbma"/><circle class="u782pnb2p"/><line x1="9.5" x2="14.5" y1="11.5" y2="11.5"/><line x1="9.5" x2="13" y1="15" y2="15"/></g>`,
		"fallback": "nodo:banner-stand",
	});
}

export default Component;
