import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/uh67wkbyg.css';
import '../../css/m/m-y27bbsm.css';
import '../../css/l/lxqdbpbzn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="uh67wkbyg"/><path class="m-y27bbsm"/><path class="lxqdbpbzn"/></g>`,
		"fallback": "kubai-line:square-split-horizontal",
	});
}

export default Component;
