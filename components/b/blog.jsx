import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/i6gclobyd.css';
import '../../css/r/r7qv-iblx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="i6gclobyd"/><line x1="7" x2="12" y1="7.5" y2="7.5"/><line x1="7" x2="12" y1="11" y2="11"/><line x1="7" x2="9.5" y1="14.5" y2="14.5"/><path class="r7qv-iblx"/></g>`,
		"fallback": "nodo:blog",
	});
}

export default Component;
