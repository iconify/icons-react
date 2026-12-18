import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/a1ye5hbuw.css';
import '../../css/p/p4os4k_cd.css';
import '../../css/y/yy-abtc8r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="a1ye5hbuw"/><path class="p4os4k_cd"/><path class="yy-abtc8r"/></g>`,
		"fallback": "kubai-line:plug-zap",
	});
}

export default Component;
