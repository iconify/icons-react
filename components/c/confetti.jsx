import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qglcdmb0g.css';
import '../../css/j/j8fke7y4e.css';
import '../../css/f/fz2jat9xp.css';
import '../../css/q/qk8ws7nan.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qglcdmb0g"/><line x1="13.5" x2="15" y1="3.75" y2="6.25"/><line x1="4" x2="6.5" y1="14" y2="12.75"/><line x1="17.75" x2="20.25" y1="10" y2="11.25"/><line x1="9" x2="10.25" y1="17.5" y2="20"/><circle class="j8fke7y4e"/><circle class="fz2jat9xp"/><circle class="qk8ws7nan"/></g>`,
		"fallback": "nodo:confetti",
	});
}

export default Component;
