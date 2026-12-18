import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fxwnb7vgp.css';
import '../../css/b/bopi9b9jn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="6.5" x2="17.5" y1="17.5" y2="6.5"/><circle class="fxwnb7vgp"/><circle class="bopi9b9jn"/></g>`,
		"fallback": "nodo:line",
	});
}

export default Component;
