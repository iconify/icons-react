import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/omt0anyvk.css';
import '../../css/d/dzafhn8xw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="omt0anyvk"/><path class="dzafhn8xw"/><line x1="17" x2="17" y1="3" y2="5"/><line x1="19" x2="20.5" y1="5.5" y2="4"/><line x1="19.5" x2="21.25" y1="7.75" y2="7.75"/></g>`,
		"fallback": "nodo:gold-bar",
	});
}

export default Component;
