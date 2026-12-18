import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gg7p7jjhb.css';
import '../../css/m/mgdp1pz8x.css';
import '../../css/s/so-kkeban.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="gg7p7jjhb"/><line x1="10.5" x2="13.5" y1="7.5" y2="7.5"/><rect class="mgdp1pz8x"/><path class="so-kkeban"/></g>`,
		"fallback": "nodo:audio-jack",
	});
}

export default Component;
