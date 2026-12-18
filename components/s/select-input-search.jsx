import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/s_w8h0pga.css';
import '../../css/m/mkbg-fb5w.css';
import '../../css/m/mieitetne.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="s_w8h0pga"/><line x1="6" x2="10" y1="9" y2="9"/><path class="mkbg-fb5w"/><line x1="4.5" x2="11" y1="20.75" y2="20.75"/><path class="mieitetne"/></g>`,
		"fallback": "nodo:select-input-search",
	});
}

export default Component;
