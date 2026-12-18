import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/ko_xdvbdw.css';
import '../../css/p/pbn06xipp.css';
import '../../css/k/ka3j5z-gq.css';
import '../../css/r/rsul3-bfh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ko_xdvbdw"/><path class="pbn06xipp"/><path class="ka3j5z-gq"/><path class="rsul3-bfh"/></g>`,
		"fallback": "kubai-line:volcano",
	});
}

export default Component;
