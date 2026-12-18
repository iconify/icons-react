import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/ukc13_t1f.css';
import '../../css/h/hp6iqmbcw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="ukc13_t1f"/><line x1="15.5" x2="20.5" y1="15.5" y2="20.5"/><path class="hp6iqmbcw"/></g>`,
		"fallback": "nodo:find-replace",
	});
}

export default Component;
