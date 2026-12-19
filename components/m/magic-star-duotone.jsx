import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/t/tens5kz8t.css';
import '../../css/l/lkyn548js.css';
import '../../css/w/wtzlexbdr.css';
import '../../css/s/sol6bw50i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="tens5kz8t"/><path class="lkyn548js"/></g><path class="wtzlexbdr"/><path class="sol6bw50i"/></g>`,
		"fallback": "fmicon:magic-star-duotone",
	});
}

export default Component;
