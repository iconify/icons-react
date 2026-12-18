import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m7mz4tbyt.css';
import '../../css/q/qgq6hgwma.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="m7mz4tbyt"/><path class="qgq6hgwma"/><line x1="17.3" x2="18.36" y1="17.3" y2="18.36"/><line x1="12" x2="12" y1="19.5" y2="21"/><line x1="6.7" x2="5.64" y1="17.3" y2="18.36"/><line x1="4.5" x2="3" y1="12" y2="12"/><line x1="6.7" x2="5.64" y1="6.7" y2="5.64"/></g>`,
		"fallback": "nodo:eclipse",
	});
}

export default Component;
