import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/y7_zcac-l.css';
import '../../css/v/v8p4tpb3x.css';
import '../../css/d/d1e0zi2-e.css';
import '../../css/h/hk7iusfqv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="y7_zcac-l"/><path class="v8p4tpb3x"/><path class="d1e0zi2-e"/><path class="hk7iusfqv"/></g>`,
		"fallback": "kubai-line:credit-card-x",
	});
}

export default Component;
