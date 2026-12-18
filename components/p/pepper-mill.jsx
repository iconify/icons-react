import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/ui8qhkbqm.css';
import '../../css/a/a72a8xpfm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ui8qhkbqm"/><line x1="12" x2="12" y1="4.5" y2="2.75"/><path class="a72a8xpfm"/><line x1="7.5" x2="16.5" y1="17.5" y2="17.5"/></g>`,
		"fallback": "nodo:pepper-mill",
	});
}

export default Component;
