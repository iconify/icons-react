import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/tvx-qzh7d.css';
import '../../css/i/i4sc9nbfq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="tvx-qzh7d"/><path class="i4sc9nbfq"/></g>`,
		"fallback": "kubai-line:arrow-left-to-line",
	});
}

export default Component;
