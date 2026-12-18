import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jqm63dyww.css';
import '../../css/d/ds455ccmd.css';
import '../../css/c/c7u3dgbin.css';
import '../../css/f/f1ucjac5m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="jqm63dyww"/><line x1="16.2" x2="20.5" y1="16.2" y2="20.5"/><circle class="ds455ccmd"/><circle class="c7u3dgbin"/><path class="f1ucjac5m"/></g>`,
		"fallback": "nodo:sentiment-analysis",
	});
}

export default Component;
