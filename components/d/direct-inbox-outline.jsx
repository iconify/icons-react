import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/k709ffgdo.css';
import '../../css/x/xt3b8dlnv.css';
import '../../css/b/bjyvkbolj.css';
import '../../css/b/bw4611n2n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="k709ffgdo"/><path class="xt3b8dlnv"/><path class="bjyvkbolj"/><path class="bw4611n2n"/></g>`,
		"fallback": "fmicon:direct-inbox-outline",
	});
}

export default Component;
