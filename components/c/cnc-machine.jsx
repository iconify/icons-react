import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lh5sq9b-n.css';
import '../../css/r/rv79as_di.css';
import '../../css/r/rb0jmq--b.css';
import '../../css/c/cihmixbhw.css';
import '../../css/r/rc2jwdboq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="lh5sq9b-n"/><path class="rv79as_di"/><path class="rb0jmq--b"/><line x1="10.5" x2="10.5" y1="9" y2="11"/><line x1="5.5" x2="15" y1="13" y2="13"/><path class="cihmixbhw"/><circle class="rc2jwdboq"/><line x1="17.5" x2="19" y1="12" y2="12"/></g>`,
		"fallback": "nodo:cnc-machine",
	});
}

export default Component;
