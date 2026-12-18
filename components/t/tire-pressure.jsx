import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/tckzh4bqi.css';
import '../../css/n/nmdbwgbnz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="tckzh4bqi"/><line x1="8.5" x2="8.5" y1="19" y2="21"/><line x1="12" x2="12" y1="19" y2="21"/><line x1="15.5" x2="15.5" y1="19" y2="21"/><line x1="12" x2="12" y1="7.5" y2="12.5"/><circle class="nmdbwgbnz"/></g>`,
		"fallback": "nodo:tire-pressure",
	});
}

export default Component;
