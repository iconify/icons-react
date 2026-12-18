import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/u4iqlcc_b.css';
import '../../css/c/ccl4j996p.css';
import '../../css/z/zx2ofzb2s.css';
import '../../css/d/d5so2rb3x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="u4iqlcc_b"/><path class="ccl4j996p"/><circle class="zx2ofzb2s"/><circle class="d5so2rb3x"/></g>`,
		"fallback": "nodo:walrus",
	});
}

export default Component;
