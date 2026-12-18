import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xlygwx5yh.css';
import '../../css/i/i425v8bmb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xlygwx5yh"/><path class="i425v8bmb"/><line x1="2.75" x2="21.25" y1="12" y2="12"/><line x1="12" x2="12" y1="5" y2="19"/><line x1="4" x2="20" y1="8.5" y2="8.5"/><line x1="4" x2="20" y1="15.5" y2="15.5"/></g>`,
		"fallback": "nodo:world-map",
	});
}

export default Component;
