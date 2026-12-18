import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wa3h5k-wf.css';
import '../../css/x/xpjb6qd-e.css';
import '../../css/o/o8zzmrqbx.css';
import '../../css/t/tnz_l6bye.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wa3h5k-wf"/><circle class="xpjb6qd-e"/><path class="o8zzmrqbx"/><circle class="tnz_l6bye"/></g>`,
		"fallback": "nodo:swords-crossed",
	});
}

export default Component;
