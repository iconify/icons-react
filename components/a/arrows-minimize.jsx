import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/si4k9bcrr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="4" x2="10" y1="4" y2="10"/><line x1="20" x2="14" y1="4" y2="10"/><line x1="20" x2="14" y1="20" y2="14"/><line x1="4" x2="10" y1="20" y2="14"/><path class="si4k9bcrr"/></g>`,
		"fallback": "nodo:arrows-minimize",
	});
}

export default Component;
