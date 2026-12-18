import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/yiykwnb5l.css';
import '../../css/l/lt-16jn4a.css';
import '../../css/m/m_on_qb2j.css';
import '../../css/r/r5r5gfb8d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="yiykwnb5l"/><circle class="lt-16jn4a"/><circle class="m_on_qb2j"/><path class="r5r5gfb8d"/></g>`,
		"fallback": "nodo:poison",
	});
}

export default Component;
