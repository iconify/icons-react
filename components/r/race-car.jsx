import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/l9iabybwx.css';
import '../../css/s/s-glhdf7j.css';
import '../../css/m/mexwz09xb.css';
import '../../css/s/s9wv27hkq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="l9iabybwx"/><line x1="9" x2="15" y1="15" y2="15"/><circle class="s-glhdf7j"/><circle class="mexwz09xb"/><circle class="s9wv27hkq"/><line x1="3" x2="7.5" y1="6.5" y2="6.5"/><line x1="5.25" x2="5.25" y1="6.5" y2="11.5"/></g>`,
		"fallback": "nodo:race-car",
	});
}

export default Component;
