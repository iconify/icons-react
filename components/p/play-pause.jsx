import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/hs4wj4b2w.css';
import '../../css/h/hvpci76qz.css';
import '../../css/t/thtrq2e7d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="hs4wj4b2w"/><path class="hvpci76qz"/><path class="thtrq2e7d"/></g>`,
		"fallback": "kubai-line:play-pause",
	});
}

export default Component;
