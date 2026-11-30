import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/r550zgb-x.css';
import '../../css/j/jbe-7z2es.css';
import '../../css/y/yz5c2ybqg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="r550zgb-x"/><path class="jbe-7z2es"/><path class="yz5c2ybqg"/></g>`,
		"fallback": "kubai-line:bath",
	});
}

export default Component;
