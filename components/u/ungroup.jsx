import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/jd8h02ksj.css';
import '../../css/l/lz1q2dbve.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="jd8h02ksj"/><path class="lz1q2dbve"/></g>`,
		"fallback": "kubai-line:ungroup",
	});
}

export default Component;
