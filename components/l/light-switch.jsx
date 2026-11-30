import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/r/rcmsnebqv.css';
import '../../css/w/w9jzcvbvd.css';
import '../../css/r/r8v1e88qn.css';
import '../../css/w/w6b5fqbhg.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGTXPSgdcb" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="rcmsnebqv"/></mask></defs><g mask="url(#SVGTXPSgdcb)"><path class="w9jzcvbvd"/></g><g mask="url(#SVGTXPSgdcb)"><path class="r8v1e88qn"/></g><path class="w6b5fqbhg"/></g>`,
		"fallback": "kubai-duotone:light-switch",
	});
}

export default Component;
