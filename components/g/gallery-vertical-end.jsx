import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/dx93_50hj.css';
import '../../css/l/lp076tb3c.css';
import '../../css/o/ogu-mxbft.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="dx93_50hj"/><path class="lp076tb3c"/><path class="ogu-mxbft"/></g>`,
		"fallback": "kubai-line:gallery-vertical-end",
	});
}

export default Component;
