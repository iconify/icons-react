import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xl6usmbgj.css';
import '../../css/f/frpy-xfnx.css';
import '../../css/j/j9cyu4s2i.css';
import '../../css/v/vvt1cbb2j.css';
import '../../css/j/j3bekibux.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xl6usmbgj"/><path class="frpy-xfnx"/><line x1="11" x2="16" y1="9.25" y2="9.25"/><path class="j9cyu4s2i"/><circle class="vvt1cbb2j"/><circle class="j3bekibux"/></g>`,
		"fallback": "nodo:tugboat",
	});
}

export default Component;
