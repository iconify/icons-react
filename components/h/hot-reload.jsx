import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/u99ujhb9d.css';
import '../../css/h/hm1dg8bft.css';
import '../../css/z/ze8ere4hv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="u99ujhb9d"/><path class="hm1dg8bft"/><path class="ze8ere4hv"/></g>`,
		"fallback": "nodo:hot-reload",
	});
}

export default Component;
