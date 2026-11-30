import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/grcrkozam.css';
import '../../css/v/vd86ihbxb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="grcrkozam"/><path class="vd86ihbxb"/></g>`,
		"fallback": "kubai-line:map-pin",
	});
}

export default Component;
