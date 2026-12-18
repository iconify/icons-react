import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bk-mubb7e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="7" x2="7" y1="4.5" y2="20.5"/><line x1="17" x2="17" y1="4.5" y2="20.5"/><line x1="3.25" x2="20.75" y1="14.5" y2="14.5"/><path class="bk-mubb7e"/><line x1="9.5" x2="9.5" y1="9" y2="14.5"/><line x1="14.5" x2="14.5" y1="9" y2="14.5"/></g>`,
		"fallback": "nodo:bridge",
	});
}

export default Component;
