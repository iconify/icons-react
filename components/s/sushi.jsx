import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/woxpoacbr.css';
import '../../css/n/ncds9fbfl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="woxpoacbr"/><path class="ncds9fbfl"/><line x1="7.5" x2="9" y1="8.27" y2="11.37"/><line x1="11.25" x2="12.75" y1="8.27" y2="11.37"/><line x1="15" x2="16.5" y1="8.27" y2="11.37"/></g>`,
		"fallback": "nodo:sushi",
	});
}

export default Component;
