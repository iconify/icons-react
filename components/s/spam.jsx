import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/opf2ftc-o.css';
import '../../css/o/oiu844v5z.css';
import '../../css/e/emi4v8fmy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="opf2ftc-o"/><path class="oiu844v5z"/><circle class="emi4v8fmy"/><line x1="14.85" x2="20.15" y1="14.6" y2="19.9"/></g>`,
		"fallback": "nodo:spam",
	});
}

export default Component;
