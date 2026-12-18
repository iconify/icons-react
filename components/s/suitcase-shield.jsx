import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/ol6a7ccpa.css';
import '../../css/x/x8h-9fbzo.css';
import '../../css/u/uk7hr0bhv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ol6a7ccpa"/><line x1="9.5" x2="9.5" y1="10" y2="16"/><path class="x8h-9fbzo"/><line x1="8.5" x2="8.5" y1="19.5" y2="21"/><path class="uk7hr0bhv"/></g>`,
		"fallback": "nodo:suitcase-shield",
	});
}

export default Component;
