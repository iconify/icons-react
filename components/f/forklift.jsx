import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/tke-irb8m.css';
import '../../css/i/i2c2p3c4q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="tke-irb8m"/><path class="i2c2p3c4q"/></g>`,
		"fallback": "vadivam:forklift",
	});
}

export default Component;
