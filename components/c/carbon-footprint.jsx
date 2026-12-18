import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/ac8hm569z.css';
import '../../css/w/wg6rh2b4p.css';
import '../../css/d/dvouwabed.css';
import '../../css/v/vw696ybnd.css';
import '../../css/s/sv6irhjyi.css';
import '../../css/x/xth4idu6q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ac8hm569z"/><circle class="wg6rh2b4p"/><circle class="dvouwabed"/><circle class="vw696ybnd"/><circle class="sv6irhjyi"/><path class="xth4idu6q"/></g>`,
		"fallback": "nodo:carbon-footprint",
	});
}

export default Component;
