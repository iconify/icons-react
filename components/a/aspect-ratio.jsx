import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/qovq7tbqz.css';
import '../../css/v/vyaa20bqq.css';
import '../../css/p/p1t3lwb8a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="qovq7tbqz"/><path class="vyaa20bqq"/><path class="p1t3lwb8a"/></g>`,
		"fallback": "kubai-line:aspect-ratio",
	});
}

export default Component;
