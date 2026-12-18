import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/ywed85k_n.css';
import '../../css/w/wdomd2bmg.css';
import '../../css/w/w3hg-nb3g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ywed85k_n"/><path class="wdomd2bmg"/><path class="w3hg-nb3g"/></g>`,
		"fallback": "kubai-line:music",
	});
}

export default Component;
