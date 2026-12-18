import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/igqnwnjlq.css';
import '../../css/k/kabuolbiw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="igqnwnjlq"/><line x1="9" x2="20.5" y1="5" y2="5"/><line x1="9" x2="16" y1="8.5" y2="8.5"/><path class="kabuolbiw"/><line x1="9" x2="20.5" y1="15.5" y2="15.5"/><line x1="9" x2="16" y1="19" y2="19"/></g>`,
		"fallback": "nodo:group-by",
	});
}

export default Component;
