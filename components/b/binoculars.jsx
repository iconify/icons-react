import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hqkoh_c6n.css';
import '../../css/z/zpstj4bhp.css';
import '../../css/p/p_ni59b0m.css';
import '../../css/u/unztxbb1d.css';
import '../../css/h/hf2jg-64g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="hqkoh_c6n"/><path class="zpstj4bhp"/><path class="p_ni59b0m"/><path class="unztxbb1d"/><path class="hf2jg-64g"/></g>`,
		"fallback": "biskit:binoculars",
	});
}

export default Component;
