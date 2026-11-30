import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/rih-4ybge.css';
import '../../css/o/oo2-9e0ny.css';
import '../../css/r/rorrx-bjs.css';
import '../../css/v/vi3n9iish.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="rih-4ybge"/><path class="oo2-9e0ny"/><path class="rorrx-bjs"/><path class="vi3n9iish"/></g>`,
		"fallback": "kineticons:letter-a-duotone",
	});
}

export default Component;
