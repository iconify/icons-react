import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/c/c221-se9n.css';
import '../../css/m/mt9qwy8md.css';
import '../../css/t/ths798byc.css';
import '../../css/j/j98k0vb2q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="c221-se9n"/><path class="mt9qwy8md"/></g><path class="ths798byc"/><path class="j98k0vb2q"/></g>`,
		"fallback": "fmicon:undo-duotone",
	});
}

export default Component;
