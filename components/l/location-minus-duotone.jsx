import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/b/b5k49ex5i.css';
import '../../css/e/ec9atxbpe.css';
import '../../css/k/k24ofpbcr.css';
import '../../css/h/h_izbqb6c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="b5k49ex5i"/><path class="ec9atxbpe"/></g><path class="k24ofpbcr"/><path class="h_izbqb6c"/></g>`,
		"fallback": "fmicon:location-minus-duotone",
	});
}

export default Component;
