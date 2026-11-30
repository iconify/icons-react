import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/o_13kdmbd.css';
import '../../css/n/ng1cnymaq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="o_13kdmbd"/><path class="o_13kdmbd"/><path class="ng1cnymaq"/></g>`,
		"fallback": "kineticons:check-circle-duotone",
	});
}

export default Component;
