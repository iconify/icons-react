import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/o5iaksbvi.css';
import '../../css/i/isyldtbpa.css';
import '../../css/t/tz8sn1b1o.css';
import '../../css/m/mwe-9d8rn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="o5iaksbvi"/><rect class="isyldtbpa"/><rect class="tz8sn1b1o"/><line x1="12" x2="12" y1="9.75" y2="7.5"/><circle class="mwe-9d8rn"/><line x1="3" x2="21" y1="21" y2="21"/></g>`,
		"fallback": "nodo:stacking-rings",
	});
}

export default Component;
