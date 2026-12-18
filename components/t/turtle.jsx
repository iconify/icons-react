import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zzbkn3b3r.css';
import '../../css/w/w-rip4ezp.css';
import '../../css/g/glno5y8bn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zzbkn3b3r"/><circle class="w-rip4ezp"/><path class="glno5y8bn"/></g>`,
		"fallback": "nodo:turtle",
	});
}

export default Component;
