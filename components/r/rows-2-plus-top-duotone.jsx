import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/e/ej7qgq1ff.css';
import '../../css/u/u7vuhfbol.css';
import '../../css/p/pb3hv2bab.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="ej7qgq1ff"/><path class="u7vuhfbol"/><path class="pb3hv2bab"/></g>`,
		"fallback": "lucide-extended:rows-2-plus-top-duotone",
	});
}

export default Component;
