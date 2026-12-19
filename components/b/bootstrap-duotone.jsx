import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/q/qkvcubbwi.css';
import '../../css/g/go3tt_b7r.css';
import '../../css/a/ac1fz8b5d.css';
import '../../css/p/pr5s85l5h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="qkvcubbwi"/><path class="go3tt_b7r"/></g><path class="ac1fz8b5d"/><path class="pr5s85l5h"/></g>`,
		"fallback": "fmicon:bootstrap-duotone",
	});
}

export default Component;
