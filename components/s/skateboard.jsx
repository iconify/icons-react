import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/y/y2y4vhb-k.css';
import '../../css/f/f80-svbem.css';
import '../../css/f/fk9-5bcpi.css';
import '../../css/f/f26hvcb-n.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGSPUWutYF" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="y2y4vhb-k"/><path class="f80-svbem"/></mask></defs><path class="fk9-5bcpi"/><g mask="url(#SVGSPUWutYF)"><path class="f26hvcb-n"/></g></g>`,
		"fallback": "kubai-duotone:skateboard",
	});
}

export default Component;
