import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wfoukbczl.css';
import '../../css/k/kji2bhbmy.css';
import '../../css/o/o-7p30b-y.css';
import '../../css/p/p50s8abhy.css';
import '../../css/r/rqnq57ujo.css';
import '../../css/z/zls5ribcn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="wfoukbczl"/><circle class="kji2bhbmy"/><circle class="o-7p30b-y"/><circle class="p50s8abhy"/><circle class="rqnq57ujo"/><circle class="zls5ribcn"/></g>`,
		"fallback": "nodo:grip-vertical",
	});
}

export default Component;
