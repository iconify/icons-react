import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fhboh3yhu.css';
import '../../css/d/d3s_8mgva.css';
import '../../css/q/q07_35b8x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="fhboh3yhu"/><path class="d3s_8mgva"/><line x1="8" x2="9.43" y1="8.5" y2="9.51"/><line x1="16.16" x2="18.25" y1="14.27" y2="15.75"/><path class="q07_35b8x"/><line x1="3.08" x2="10.42" y1="17.5" y2="17.5"/><line x1="15.5" x2="21.25" y1="18" y2="18"/></g>`,
		"fallback": "nodo:distillation",
	});
}

export default Component;
