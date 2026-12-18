import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/i9ypncb9b.css';
import '../../css/c/c9uapbcsj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="i9ypncb9b"/><line x1="4" x2="8" y1="7.5" y2="7.5"/><line x1="4" x2="8" y1="12" y2="12"/><line x1="4" x2="8" y1="16.5" y2="16.5"/><path class="c9uapbcsj"/></g>`,
		"fallback": "nodo:notebook-share",
	});
}

export default Component;
