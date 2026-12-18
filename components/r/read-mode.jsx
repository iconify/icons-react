import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/ntfgq2bsf.css';
import '../../css/u/uzq7kdb7b.css';
import '../../css/p/p-lkpebqt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="ntfgq2bsf"/><circle class="uzq7kdb7b"/><path class="p-lkpebqt"/><line x1="4" x2="20" y1="5" y2="5"/><line x1="4" x2="15" y1="9" y2="9"/></g>`,
		"fallback": "nodo:read-mode",
	});
}

export default Component;
