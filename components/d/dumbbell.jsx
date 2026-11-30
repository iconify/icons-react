import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/v/v27s4ubam.css';
import '../../css/m/mz8elk2cq.css';
import '../../css/y/y1u7y6j1m.css';
import '../../css/h/hpe9ryb0d.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGJvkbzcue" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="v27s4ubam"/></mask><mask id="SVGOt696cBL" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="mz8elk2cq"/></mask></defs><g mask="url(#SVGOt696cBL)"><g mask="url(#SVGJvkbzcue)"><path class="y1u7y6j1m"/></g></g><path class="hpe9ryb0d"/></g>`,
		"fallback": "kubai-duotone:dumbbell",
	});
}

export default Component;
