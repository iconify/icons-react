import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/htm9gf6af.css';
import '../../css/k/k6aaedqcg.css';
import '../../css/n/nhwn8_bcd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="htm9gf6af"/><path class="k6aaedqcg"/><path class="nhwn8_bcd"/></g>`,
		"fallback": "kubai-line:sheet",
	});
}

export default Component;
