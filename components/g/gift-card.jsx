import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/pb-ggwbdw.css';
import '../../css/f/fi4p5ibqo.css';
import '../../css/w/weddopsmh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="pb-ggwbdw"/><path class="fi4p5ibqo"/><path class="weddopsmh"/></g>`,
		"fallback": "kubai-line:gift-card",
	});
}

export default Component;
