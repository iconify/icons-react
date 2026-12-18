import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/g-quo5bie.css';
import '../../css/i/ix9ot_jmv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="g-quo5bie"/><line x1="7.5" x2="7.5" y1="11.5" y2="15.5"/><line x1="12" x2="12" y1="11.5" y2="15.5"/><line x1="16.5" x2="16.5" y1="11.5" y2="15.5"/><line x1="6" x2="6" y1="18.5" y2="20.5"/><line x1="18" x2="18" y1="18.5" y2="20.5"/><path class="ix9ot_jmv"/></g>`,
		"fallback": "nodo:heater",
	});
}

export default Component;
