import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/g5765f_gk.css';
import '../../css/q/qai-bxbpy.css';
import '../../css/h/he-b50spf.css';
import '../../css/z/z-iguo9bp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="g5765f_gk"/><circle class="qai-bxbpy"/><circle class="he-b50spf"/><path class="z-iguo9bp"/><line x1="8.5" x2="7.75" y1="19" y2="21"/><line x1="12.5" x2="11.75" y1="19" y2="21"/><line x1="16.5" x2="15.75" y1="19" y2="21"/></g>`,
		"fallback": "nodo:depression",
	});
}

export default Component;
