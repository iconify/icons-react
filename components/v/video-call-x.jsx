import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gor_t79jn.css';
import '../../css/p/pxjisubfp.css';
import '../../css/l/lw8zu6bsl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="gor_t79jn"/><circle class="pxjisubfp"/><path class="lw8zu6bsl"/></g>`,
		"fallback": "nodo:video-call-x",
	});
}

export default Component;
