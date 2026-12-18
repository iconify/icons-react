import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gvv0kcbpb.css';
import '../../css/m/m_vleo2qj.css';
import '../../css/v/vx_2jv4iy.css';
import '../../css/n/naq653btn.css';
import '../../css/l/ltsb5rbev.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="gvv0kcbpb"/><path class="m_vleo2qj"/><circle class="vx_2jv4iy"/><circle class="naq653btn"/><path class="ltsb5rbev"/></g>`,
		"fallback": "nodo:deer",
	});
}

export default Component;
