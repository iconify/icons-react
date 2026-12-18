import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/ctxkzmi9h.css';
import '../../css/x/xbdfjab3x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="ctxkzmi9h"/><line x1="4" x2="20" y1="7.5" y2="4"/><line x1="6" x2="12.5" y1="15.5" y2="15.5"/><circle class="xbdfjab3x"/></g>`,
		"fallback": "nodo:scanner",
	});
}

export default Component;
