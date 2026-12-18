import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/s_ugj8b6g.css';
import '../../css/t/t6nmedcbw.css';
import '../../css/z/zo5c8878p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="s_ugj8b6g"/><circle class="t6nmedcbw"/><path class="zo5c8878p"/></g>`,
		"fallback": "nodo:medal",
	});
}

export default Component;
