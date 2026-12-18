import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/otz2sjbqr.css';
import '../../css/j/jqg29vjpq.css';
import '../../css/t/twty1ix1d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="otz2sjbqr"/><rect class="jqg29vjpq"/><path class="twty1ix1d"/><line x1="12" x2="12" y1="3" y2="5"/><line x1="4.64" x2="6.37" y1="8.75" y2="9.75"/><line x1="19.36" x2="17.63" y1="8.75" y2="9.75"/></g>`,
		"fallback": "nodo:siren",
	});
}

export default Component;
