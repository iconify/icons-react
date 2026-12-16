import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/e/epnui1bei.css';
import '../../css/w/w7pi0_qbq.css';
import '../../css/l/l-mctpb2c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="epnui1bei"/><path class="w7pi0_qbq"/><path class="l-mctpb2c"/></g>`,
		"fallback": "withicons-bauhaus:map-pin-house",
	});
}

export default Component;
