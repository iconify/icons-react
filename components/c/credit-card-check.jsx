import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/u6wjvu99a.css';
import '../../css/w/whl4dtb6n.css';
import '../../css/d/d1e0zi2-e.css';
import '../../css/q/qfa68ypzz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="u6wjvu99a"/><path class="whl4dtb6n"/><path class="d1e0zi2-e"/><path class="qfa68ypzz"/></g>`,
		"fallback": "kubai-line:credit-card-check",
	});
}

export default Component;
