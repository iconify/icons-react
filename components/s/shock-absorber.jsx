import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/ikirqmbyo.css';
import '../../css/l/lc44opbco.css';
import '../../css/e/e32n0zb3l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="ikirqmbyo"/><line x1="12" x2="12" y1="5.75" y2="7.25"/><line x1="7" x2="17" y1="7.25" y2="7.25"/><path class="lc44opbco"/><line x1="7" x2="17" y1="16.25" y2="16.25"/><line x1="12" x2="12" y1="16.25" y2="18.25"/><circle class="e32n0zb3l"/></g>`,
		"fallback": "nodo:shock-absorber",
	});
}

export default Component;
