import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/w/w911r0bgs.css';
import '../../css/d/du9_k7b_y.css';
import '../../css/p/pk2m637zf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="w911r0bgs"/><path class="du9_k7b_y"/><path class="pk2m637zf"/></g>`,
		"fallback": "lucide-extended:hard-drive-upload-duotone",
	});
}

export default Component;
