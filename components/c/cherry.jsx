import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/j/jtdg755ld.css';
import '../../css/h/hywwr4bdj.css';
import '../../css/q/q4rcmtb4d.css';
import '../../css/e/e3c77l5wt.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGraFFmd4Z" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="jtdg755ld"/></mask><mask id="SVGHWPeAb0w" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="hywwr4bdj"/></mask></defs><g mask="url(#SVGHWPeAb0w)" transform="translate(-.664 -.664)scale(1.083)"><g mask="url(#SVGraFFmd4Z)"><path class="q4rcmtb4d"/></g></g><path transform="translate(-.664 -.664)scale(1.083)" class="e3c77l5wt"/></g>`,
		"fallback": "kubai-duotone:cherry",
	});
}

export default Component;
