import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jmkb7_dyy.css';
import '../../css/k/kol7-bcbf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="jmkb7_dyy"/><path class="kol7-bcbf"/><line x1="5" x2="16" y1="3.5" y2="7.75"/><line x1="19" x2="8" y1="3.5" y2="7.75"/></g>`,
		"fallback": "nodo:drum",
	});
}

export default Component;
