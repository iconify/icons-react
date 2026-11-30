import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/lpac9tnja.css';
import '../../css/w/wc9g6-byd.css';
import '../../css/z/zjj8obbxn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="lpac9tnja"/><path class="wc9g6-byd"/><path class="zjj8obbxn"/></g>`,
		"fallback": "kubai-line:pen",
	});
}

export default Component;
