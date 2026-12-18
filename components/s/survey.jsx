import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bz6jd_2qk.css';
import '../../css/q/qe8fp320q.css';
import '../../css/x/xkdn2ac7s.css';
import '../../css/c/cgbnkemkj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="bz6jd_2qk"/><rect class="qe8fp320q"/><circle class="xkdn2ac7s"/><line x1="12" x2="16" y1="11" y2="11"/><circle class="cgbnkemkj"/><line x1="12" x2="16" y1="16" y2="16"/></g>`,
		"fallback": "nodo:survey",
	});
}

export default Component;
