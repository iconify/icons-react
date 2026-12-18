import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/b1g1kpbaz.css';
import '../../css/b/bczl-sbct.css';
import '../../css/o/okuoknbrh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="b1g1kpbaz"/><path class="bczl-sbct"/><line x1="6.25" x2="17.75" y1="12.5" y2="12.5"/><path class="okuoknbrh"/></g>`,
		"fallback": "nodo:basketball-hoop",
	});
}

export default Component;
