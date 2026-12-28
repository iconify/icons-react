import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/cj50d69eb.css';
import '../../css/v/vbdic2bhu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="cj50d69eb"/><path class="vbdic2bhu"/></g>`,
		"fallback": "vadivam:egg-crack",
	});
}

export default Component;
