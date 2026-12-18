import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/q7jkmib6n.css';
import '../../css/j/jmxpclb3m.css';
import '../../css/d/dmzu3ubtm.css';
import '../../css/k/k0smctd-d.css';
import '../../css/v/veb7o5c4l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="7" y1="12" y2="12"/><line x1="10.5" x2="13.5" y1="12" y2="12"/><line x1="17" x2="20" y1="12" y2="12"/><circle class="q7jkmib6n"/><circle class="jmxpclb3m"/><circle class="dmzu3ubtm"/><circle class="k0smctd-d"/><circle class="veb7o5c4l"/></g>`,
		"fallback": "nodo:stroke-dashed",
	});
}

export default Component;
