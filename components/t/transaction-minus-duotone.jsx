import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/a/akf-8bbra.css';
import '../../css/x/xcqpoz7xg.css';
import '../../css/x/x-mlfhr9b.css';
import '../../css/m/mo1s1pblp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="akf-8bbra"/><path class="xcqpoz7xg"/></g><path class="x-mlfhr9b"/><path class="mo1s1pblp"/></g>`,
		"fallback": "fmicon:transaction-minus-duotone",
	});
}

export default Component;
