import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/q0dvx-b2s.css';
import '../../css/v/vsov8dron.css';
import '../../css/l/lzbxov5iz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="q0dvx-b2s"/><path class="vsov8dron"/><path class="lzbxov5iz"/></g>`,
		"fallback": "kubai-line:align-start-vertical",
	});
}

export default Component;
