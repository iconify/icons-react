import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hlf2wnb7a.css';
import '../../css/z/zs3onljgc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="hlf2wnb7a"/><line x1="6.25" x2="6.25" y1="10" y2="13"/><line x1="17.75" x2="17.75" y1="10" y2="13"/><path class="zs3onljgc"/></g>`,
		"fallback": "nodo:castle",
	});
}

export default Component;
