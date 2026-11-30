import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/x1gvnrp9r.css';
import '../../css/o/ovpb2acqp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="x1gvnrp9r"/><path class="ovpb2acqp"/></g>`,
		"fallback": "kubai-line:arrow-big-up-dash",
	});
}

export default Component;
