import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/b7bka7qyp.css';
import '../../css/v/vz2mh8f9q.css';
import '../../css/w/wqngo9bap.css';
import '../../css/v/vxtjqnbop.css';
import '../../css/o/otsernnqv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="b7bka7qyp"/><path class="vz2mh8f9q"/><path class="wqngo9bap"/><path class="vxtjqnbop"/><path class="otsernnqv"/></g>`,
		"fallback": "kubai-line:molecule",
	});
}

export default Component;
