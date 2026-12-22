import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/c/ckug9kbjn.css';
import '../../css/v/v89pbbbak.css';
import '../../css/w/w3cjkmbfr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="ckug9kbjn"/><path class="v89pbbbak"/><path class="w3cjkmbfr"/></g>`,
		"fallback": "lucide-extended:wardrobe-duotone",
	});
}

export default Component;
