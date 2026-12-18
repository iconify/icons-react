import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lucp7y8yf.css';
import '../../css/a/auvlp_nbv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="lucp7y8yf"/><line x1="7.25" x2="10" y1="5.5" y2="8.63"/><line x1="16.75" x2="14" y1="5.5" y2="8.63"/><rect class="auvlp_nbv"/></g>`,
		"fallback": "nodo:slingshot",
	});
}

export default Component;
