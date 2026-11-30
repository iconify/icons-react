import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/yfw0fabsp.css';
import '../../css/l/lpvpazdbo.css';
import '../../css/h/hnf_vhgzr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="yfw0fabsp"/><path class="lpvpazdbo"/><path class="hnf_vhgzr"/></g>`,
		"fallback": "kubai-line:mail-minus",
	});
}

export default Component;
