import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/k7uu6hs2p.css';
import '../../css/j/jy2u6qbys.css';
import '../../css/o/ovpb2acqp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="k7uu6hs2p"/><path class="jy2u6qbys"/><path class="ovpb2acqp"/></g>`,
		"fallback": "kubai-line:type",
	});
}

export default Component;
