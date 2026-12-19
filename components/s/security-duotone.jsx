import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/i/ixkpw5wnj.css';
import '../../css/r/rgod9ubiu.css';
import '../../css/f/fcmbosbiw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="ixkpw5wnj"/><path class="rgod9ubiu"/></g><path class="fcmbosbiw"/></g>`,
		"fallback": "fmicon:security-duotone",
	});
}

export default Component;
