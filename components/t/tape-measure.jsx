import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/t4fjf998a.css';
import '../../css/b/ba16uacfu.css';
import '../../css/c/c2pzh0bjt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="t4fjf998a"/><path class="ba16uacfu"/><path class="c2pzh0bjt"/></g>`,
		"fallback": "kubai-line:tape-measure",
	});
}

export default Component;
