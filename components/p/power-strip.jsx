import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/ig3xvzfqd.css';
import '../../css/m/mgdbyqb2g.css';
import '../../css/l/lh_d7eb-v.css';
import '../../css/t/tj5pyvb6s.css';
import '../../css/n/nl1e_-b2w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="ig3xvzfqd"/><circle class="mgdbyqb2g"/><circle class="lh_d7eb-v"/><circle class="tj5pyvb6s"/><path class="nl1e_-b2w"/></g>`,
		"fallback": "nodo:power-strip",
	});
}

export default Component;
