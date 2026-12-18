import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/s00636b2j.css';
import '../../css/j/jgq1p2b-z.css';
import '../../css/m/m_6991b2j.css';
import '../../css/u/u5doo6orm.css';
import '../../css/y/yf-m1bboi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="s00636b2j"/><path class="jgq1p2b-z"/><circle class="m_6991b2j"/><circle class="u5doo6orm"/><path class="yf-m1bboi"/></g>`,
		"fallback": "nodo:rafting",
	});
}

export default Component;
