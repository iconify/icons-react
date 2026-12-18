import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/czzqcub0g.css';
import '../../css/u/u9tfhubgp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="czzqcub0g"/><path class="u9tfhubgp"/></g>`,
		"fallback": "nodo:pomegranate",
	});
}

export default Component;
