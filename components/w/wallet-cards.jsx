import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/oeeo09b1v.css';
import '../../css/d/dszpaccew.css';
import '../../css/o/o7ndc5b2c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="oeeo09b1v"/><path class="dszpaccew"/><path class="o7ndc5b2c"/></g>`,
		"fallback": "kubai-line:wallet-cards",
	});
}

export default Component;
