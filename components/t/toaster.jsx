import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/h/h7nr62b7m.css';
import '../../css/p/puktn4beb.css';
import '../../css/d/d8nb4qbof.css';
import '../../css/t/twr1zlilr.css';
import '../../css/o/onuez3bhr.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGN71gNdJa" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="h7nr62b7m"/></mask><mask id="SVGmqbbzc6y" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="puktn4beb"/></mask></defs><g mask="url(#SVGmqbbzc6y)"><g mask="url(#SVGN71gNdJa)"><path class="d8nb4qbof"/></g></g><path class="twr1zlilr"/><path class="onuez3bhr"/></g>`,
		"fallback": "kubai-duotone:toaster",
	});
}

export default Component;
