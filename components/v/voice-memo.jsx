import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/is62o733c.css';
import '../../css/q/q-q--ox7l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="is62o733c"/><path class="q-q--ox7l"/><line x1="7.5" x2="7.5" y1="15" y2="20.5"/><line x1="14.5" x2="14.5" y1="9" y2="15"/><line x1="18" x2="18" y1="6.5" y2="17.5"/><line x1="21" x2="21" y1="10.5" y2="13.5"/></g>`,
		"fallback": "nodo:voice-memo",
	});
}

export default Component;
