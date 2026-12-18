import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/l5s63ozmz.css';
import '../../css/r/r1nb6bb6y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="l5s63ozmz"/><line x1="3" x2="20.9" y1="9" y2="9"/><line x1="2.75" x2="21.25" y1="16.5" y2="16.5"/><line x1="7" x2="7" y1="13.5" y2="16.5"/><line x1="17" x2="17" y1="13.5" y2="16.5"/><path class="r1nb6bb6y"/></g>`,
		"fallback": "nodo:monorail",
	});
}

export default Component;
