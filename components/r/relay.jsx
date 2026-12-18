import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/sx86-2box.css';
import '../../css/u/umynkac1l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="sx86-2box"/><line x1="3.5" x2="9" y1="16.5" y2="7.5"/><line x1="18" x2="18" y1="3" y2="8"/><path class="umynkac1l"/><line x1="11.75" x2="13.25" y1="12" y2="12"/></g>`,
		"fallback": "nodo:relay",
	});
}

export default Component;
