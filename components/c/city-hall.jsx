import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/brrdh6brq.css';
import '../../css/t/tdkjv3bwe.css';
import '../../css/k/kk47h2bpn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="12" x2="12" y1="2.75" y2="5.5"/><path class="brrdh6brq"/><rect class="tdkjv3bwe"/><path class="kk47h2bpn"/><line x1="7" x2="7" y1="13.5" y2="16.5"/><line x1="17" x2="17" y1="13.5" y2="16.5"/></g>`,
		"fallback": "nodo:city-hall",
	});
}

export default Component;
