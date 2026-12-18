import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lxd_c6fzc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="lxd_c6fzc"/><line x1="12" x2="12" y1="3" y2="21"/><line x1="19.794" x2="4.206" y1="7.5" y2="16.5"/><line x1="19.794" x2="4.206" y1="16.5" y2="7.5"/></g>`,
		"fallback": "nodo:isometric",
	});
}

export default Component;
