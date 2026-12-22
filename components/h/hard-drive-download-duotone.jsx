import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fsx-vpfnu.css';
import '../../css/d/du9_k7b_y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="fsx-vpfnu"/><path class="du9_k7b_y"/></g>`,
		"fallback": "lucide-extended:hard-drive-download-duotone",
	});
}

export default Component;
