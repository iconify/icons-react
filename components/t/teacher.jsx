import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/p9i65vbiq.css';
import '../../css/q/qs1k0sb1a.css';
import '../../css/v/vj66xeeqn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="p9i65vbiq"/><path class="qs1k0sb1a"/><rect class="vj66xeeqn"/><line x1="15" x2="18.75" y1="6.75" y2="6.75"/><line x1="10.25" x2="14.5" y1="15.25" y2="11"/></g>`,
		"fallback": "nodo:teacher",
	});
}

export default Component;
