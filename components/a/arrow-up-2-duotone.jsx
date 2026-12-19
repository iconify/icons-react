import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/l/leyy-lkuj.css';
import '../../css/z/z5s7epbkk.css';
import '../../css/j/js7hscxbn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="leyy-lkuj"/><path class="z5s7epbkk"/></g><path class="js7hscxbn"/></g>`,
		"fallback": "fmicon:arrow-up-2-duotone",
	});
}

export default Component;
