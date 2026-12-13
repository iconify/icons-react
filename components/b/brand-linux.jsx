import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/qea4b1wft.css';
import '../../css/i/ijyp1hsvh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="qea4b1wft"/><path class="ijyp1hsvh"/></g>`,
		"fallback": "tabler:brand-linux",
	});
}

export default Component;
