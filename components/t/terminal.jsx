import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/piiu_c_vm.css';
import '../../css/n/nfyn-py5x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="piiu_c_vm"/><path class="nfyn-py5x"/></g>`,
		"fallback": "biskit:terminal",
	});
}

export default Component;
