import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/g/gkc7p4b7j.css';
import '../../css/e/ej4f99tsi.css';
import '../../css/o/oix72ibkt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="gkc7p4b7j"/><path class="ej4f99tsi"/><path class="oix72ibkt"/></g>`,
		"fallback": "lucide-extended:badge-question-mark-duotone",
	});
}

export default Component;
