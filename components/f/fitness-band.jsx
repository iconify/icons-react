import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/v/vtyhrrbkt.css';
import '../../css/r/rmxh82d-g.css';
import '../../css/h/h82yxyb4g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="vtyhrrbkt"/><path class="rmxh82d-g"/><path class="h82yxyb4g"/></g>`,
		"fallback": "kubai-line:fitness-band",
	});
}

export default Component;
