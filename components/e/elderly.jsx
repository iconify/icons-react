import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/ck-8ftflh.css';
import '../../css/w/wa_nm66sb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="ck-8ftflh"/><path class="wa_nm66sb"/></g>`,
		"fallback": "nodo:elderly",
	});
}

export default Component;
