import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rybryb0to.css';
import '../../css/f/fgr6dkbls.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="rybryb0to"/><rect class="fgr6dkbls"/><line x1="11.5" x2="20.5" y1="5.5" y2="5.5"/><line x1="11.5" x2="20.5" y1="12" y2="12"/><line x1="11.5" x2="20.5" y1="18.5" y2="18.5"/></g>`,
		"fallback": "nodo:checklist",
	});
}

export default Component;
