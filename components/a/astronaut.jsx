import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qcs_7qqsg.css';
import '../../css/s/s_6suum4s.css';
import '../../css/p/pk2ho4bik.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="qcs_7qqsg"/><rect class="s_6suum4s"/><path class="pk2ho4bik"/><line x1="10" x2="14" y1="18.25" y2="18.25"/></g>`,
		"fallback": "nodo:astronaut",
	});
}

export default Component;
