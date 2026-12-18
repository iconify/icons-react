import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/ifmfo8sqo.css';
import '../../css/g/gli-vsbcp.css';
import '../../css/e/eoeamqj-b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ifmfo8sqo"/><rect class="gli-vsbcp"/><path class="eoeamqj-b"/></g>`,
		"fallback": "nodo:chat-video",
	});
}

export default Component;
