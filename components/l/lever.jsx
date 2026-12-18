import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/i4jms_bob.css';
import '../../css/c/cq8onxbti.css';
import '../../css/h/hr2_g4bvs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="3" x2="21" y1="17" y2="11"/><path class="i4jms_bob"/><circle class="cq8onxbti"/><line x1="18.5" x2="18.5" y1="3.5" y2="8.75"/><path class="hr2_g4bvs"/></g>`,
		"fallback": "nodo:lever",
	});
}

export default Component;
