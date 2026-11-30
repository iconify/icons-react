import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/z4k5tqb3n.css';
import '../../css/t/tnkriacgk.css';
import '../../css/w/w805mabcn.css';
import '../../css/g/g2kvxkvux.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="z4k5tqb3n"/><path class="tnkriacgk"/><path class="w805mabcn"/><path class="g2kvxkvux"/></g>`,
		"fallback": "kineticons:code-duotone",
	});
}

export default Component;
