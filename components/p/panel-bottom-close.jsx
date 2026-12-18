import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/wugtiwm7n.css';
import '../../css/n/n9h5_9byn.css';
import '../../css/r/r9m5pabcn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="wugtiwm7n"/><path class="n9h5_9byn"/><path class="r9m5pabcn"/></g>`,
		"fallback": "kubai-line:panel-bottom-close",
	});
}

export default Component;
