import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/y28cn38wb.css';
import '../../css/t/tj0ap-jwq.css';
import '../../css/j/jkz72-2rz.css';
import '../../css/g/gr_z42btx.css';
import '../../css/u/udrsrzb1k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="y28cn38wb"/><path class="tj0ap-jwq"/><circle class="jkz72-2rz"/><circle class="gr_z42btx"/><circle class="udrsrzb1k"/></g>`,
		"fallback": "nodo:petri-dish",
	});
}

export default Component;
