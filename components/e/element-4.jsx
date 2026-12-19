import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/ezh3i34yg.css';
import '../../css/i/irbr_wb2n.css';
import '../../css/u/umtbxibnz.css';
import '../../css/p/pvc365bsz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ezh3i34yg"/><path class="irbr_wb2n"/><path class="umtbxibnz"/><path class="pvc365bsz"/></g>`,
		"fallback": "fmicon:element-4",
	});
}

export default Component;
