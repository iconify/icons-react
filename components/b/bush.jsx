import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lz78jebvk.css';
import '../../css/e/erk7zubqa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="lz78jebvk"/><line x1="2.75" x2="21.25" y1="19.5" y2="19.5"/><path class="erk7zubqa"/></g>`,
		"fallback": "nodo:bush",
	});
}

export default Component;
