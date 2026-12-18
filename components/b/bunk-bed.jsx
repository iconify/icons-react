import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bdal8sptn.css';
import '../../css/t/t4-jwbcvu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="4" x2="4" y1="3" y2="21"/><line x1="20" x2="20" y1="3" y2="21"/><line x1="4" x2="20" y1="10.5" y2="10.5"/><line x1="4" x2="20" y1="18" y2="18"/><rect class="bdal8sptn"/><rect class="t4-jwbcvu"/></g>`,
		"fallback": "nodo:bunk-bed",
	});
}

export default Component;
