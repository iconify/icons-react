import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pt41swenp.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/k/k45h-7boq.css';
import '../../css/w/w7fnjjbvp.css';
import '../../css/q/qi4czrbzz.css';
import '../../css/m/m8o_a2c4o.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><clipPath id="SVGBjfsBdTG" clipPathUnits="userSpaceOnUse"><path class="pt41swenp"/></clipPath><mask id="SVGIXVaAcMA" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="k45h-7boq"/></mask></defs><g mask="url(#SVGIXVaAcMA)"><path class="w7fnjjbvp"/></g><path class="qi4czrbzz"/><g clip-path="url(#SVGBjfsBdTG)"><path class="m8o_a2c4o"/></g></g>`,
		"fallback": "kubai-duotone:lighthouse",
	});
}

export default Component;
