import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/a/amm061bhl.css';
import '../../css/y/y7i0kwb0e.css';
import '../../css/l/lao6lmbmi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="amm061bhl"/><path class="y7i0kwb0e"/><path class="lao6lmbmi"/></g>`,
		"fallback": "lucide-extended:salad-duotone",
	});
}

export default Component;
