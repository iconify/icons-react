import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/bob3p93gt.css';
import '../../css/w/w9avy8s8b.css';
import '../../css/n/nhrvz8b-n.css';
import '../../css/x/x2l3d1bnt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="bob3p93gt"/><path class="w9avy8s8b"/><path class="nhrvz8b-n"/><path class="x2l3d1bnt"/></g>`,
		"fallback": "fmicon:educare-ekt-bulk",
	});
}

export default Component;
