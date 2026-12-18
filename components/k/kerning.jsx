import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qxqhe1z-t.css';
import '../../css/f/frzxj2bns.css';
import '../../css/o/oeorkhbon.css';
import '../../css/j/jl6n1ob-a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qxqhe1z-t"/><line x1="5" x2="10" y1="11" y2="11"/><path class="frzxj2bns"/><line x1="3.5" x2="9.5" y1="19.5" y2="19.5"/><path class="oeorkhbon"/><line x1="20.5" x2="14.5" y1="19.5" y2="19.5"/><path class="jl6n1ob-a"/></g>`,
		"fallback": "nodo:kerning",
	});
}

export default Component;
