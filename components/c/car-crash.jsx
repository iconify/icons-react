import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/z_9hj3byp.css';
import '../../css/k/kz43o5b3y.css';
import '../../css/j/j__uhdczg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="z_9hj3byp"/><line x1="8.5" x2="12.5" y1="17" y2="17"/><circle class="kz43o5b3y"/><circle class="j__uhdczg"/><line x1="5.5" x2="14.5" y1="11.5" y2="11.5"/><line x1="18.43" x2="19.58" y1="9.95" y2="8.31"/><line x1="19.5" x2="21.25" y1="12" y2="12"/><line x1="18.43" x2="19.58" y1="14.05" y2="15.69"/></g>`,
		"fallback": "nodo:car-crash",
	});
}

export default Component;
