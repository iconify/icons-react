import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/b5-bmub3i.css';
import '../../css/u/uvake0ckm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="b5-bmub3i"/><line x1="12" x2="12" y1="5.75" y2="9"/><line x1="10.5" x2="7" y1="9" y2="14.5"/><line x1="13.5" x2="17" y1="9" y2="14.5"/><path class="uvake0ckm"/></g>`,
		"fallback": "nodo:bolt-cutter",
	});
}

export default Component;
