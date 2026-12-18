import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/s1_tlernm.css';
import '../../css/d/doqwfbwmt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="s1_tlernm"/><line x1="12" x2="12" y1="6.5" y2="17.5"/><path class="doqwfbwmt"/><line x1="15.25" x2="18.25" y1="10.5" y2="13.5"/><line x1="18.25" x2="15.25" y1="10.5" y2="13.5"/></g>`,
		"fallback": "nodo:symbol-boolean",
	});
}

export default Component;
