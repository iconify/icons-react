import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/rcchmtdtz.css';
import '../../css/c/c-i89ubht.css';
import '../../css/q/qy90xf_5u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="rcchmtdtz"/><path class="c-i89ubht"/><path class="qy90xf_5u"/></g>`,
		"fallback": "kubai-line:golf-flag",
	});
}

export default Component;
