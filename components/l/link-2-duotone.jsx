import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/e/e34otm9di.css';
import '../../css/m/mc4y3p3gy.css';
import '../../css/r/rm09m_1hz.css';
import '../../css/d/dr1bdccub.css';
import '../../css/y/y7gb_-cqd.css';
import '../../css/n/nt5o6cb6r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="e34otm9di"/><path class="mc4y3p3gy"/><path class="rm09m_1hz"/><path class="dr1bdccub"/></g><path class="y7gb_-cqd"/><path class="nt5o6cb6r"/></g>`,
		"fallback": "fmicon:link-2-duotone",
	});
}

export default Component;
