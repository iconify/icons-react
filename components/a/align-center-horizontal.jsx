import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/weddopsmh.css';
import '../../css/b/b68le2bdp.css';
import '../../css/d/dq0_p1vgx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="weddopsmh"/><path class="b68le2bdp"/><path class="dq0_p1vgx"/></g>`,
		"fallback": "kubai-line:align-center-horizontal",
	});
}

export default Component;
