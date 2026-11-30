import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/lgsq06b5m.css';
import '../../css/y/ygyz1kriv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="lgsq06b5m"/><path class="ygyz1kriv"/></g>`,
		"fallback": "kubai-line:skateboard",
	});
}

export default Component;
