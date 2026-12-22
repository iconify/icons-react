import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/v/v5e_e1klt.css';
import '../../css/a/a046p4smg.css';
import '../../css/o/o85lcabwh.css';
import '../../css/i/i1i5wz4ar.css';
import '../../css/u/uzqlvobqt.css';
import '../../css/c/cmxeo-bvk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="v5e_e1klt"/><path class="a046p4smg"/><path class="o85lcabwh"/><path class="i1i5wz4ar"/><path class="uzqlvobqt"/><path class="cmxeo-bvk"/></g>`,
		"fallback": "matita:bell-electric",
	});
}

export default Component;
