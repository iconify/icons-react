import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/r0omjrb5s.css';
import '../../css/t/tt___abjp.css';
import '../../css/l/l3fq68bcg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="r0omjrb5s"/><path class="tt___abjp"/><path class="l3fq68bcg"/></g>`,
		"fallback": "kubai-line:fingerprint",
	});
}

export default Component;
