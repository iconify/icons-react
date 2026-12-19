import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/h/hjgg69q2h.css';
import '../../css/n/njpb5ubqi.css';
import '../../css/i/iy4igvm2z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="hjgg69q2h"/><path class="njpb5ubqi"/></g><path class="iy4igvm2z"/></g>`,
		"fallback": "fmicon:moon-duotone",
	});
}

export default Component;
