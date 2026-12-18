import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xf732yzam.css';
import '../../css/t/t_i75ab4i.css';
import '../../css/r/riwnzh89k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xf732yzam"/><path class="t_i75ab4i"/><line x1="7" x2="12.6" y1="15" y2="15"/><circle class="riwnzh89k"/></g>`,
		"fallback": "nodo:coffee-maker",
	});
}

export default Component;
