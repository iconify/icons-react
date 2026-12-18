import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/n5jpltwdt.css';
import '../../css/u/uts61l3nc.css';
import '../../css/s/si4hlkocs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="n5jpltwdt"/><line x1="7.25" x2="13.75" y1="7" y2="7"/><line x1="7.25" x2="11.25" y1="10.5" y2="10.5"/><circle class="uts61l3nc"/><path class="si4hlkocs"/></g>`,
		"fallback": "nodo:passport-stamp",
	});
}

export default Component;
