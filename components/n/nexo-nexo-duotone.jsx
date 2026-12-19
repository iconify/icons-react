import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/o/o1dc7yp8t.css';
import '../../css/h/hjf59_bzg.css';
import '../../css/u/u-70iobpz.css';
import '../../css/y/ye6f7-dqf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="o1dc7yp8t"/><path class="hjf59_bzg"/></g><path class="u-70iobpz"/><path class="ye6f7-dqf"/></g>`,
		"fallback": "fmicon:nexo-nexo-duotone",
	});
}

export default Component;
