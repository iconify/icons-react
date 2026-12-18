import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/s94yehx0i.css';
import '../../css/k/k1jwjrxfb.css';
import '../../css/l/larxos8-l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="s94yehx0i"/><line x1="8.5" x2="3.5" y1="17.5" y2="4.5"/><line x1="15.5" x2="20.5" y1="17.5" y2="4.5"/><path class="k1jwjrxfb"/><path class="larxos8-l"/></g>`,
		"fallback": "nodo:hologram",
	});
}

export default Component;
