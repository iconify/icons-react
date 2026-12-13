import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/ifjlhrtls.css';
import '../../css/u/ukhpd8jlv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ifjlhrtls"/><path class="ukhpd8jlv"/></g>`,
		"fallback": "tabler:self-hosting",
	});
}

export default Component;
