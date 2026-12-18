import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qsaxmuvqb.css';
import '../../css/b/bo1z52b_e.css';
import '../../css/n/nmdbwgbnz.css';
import '../../css/t/tr01oyj2u.css';
import '../../css/y/ymd_5iu5a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qsaxmuvqb"/><circle class="bo1z52b_e"/><circle class="nmdbwgbnz"/><circle class="tr01oyj2u"/><path class="ymd_5iu5a"/></g>`,
		"fallback": "nodo:hot-tub",
	});
}

export default Component;
