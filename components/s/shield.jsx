import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/f2h-y9lrm.css';
import '../../css/p/p15rmtbws.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="f2h-y9lrm"/><path class="p15rmtbws"/></g>`,
		"fallback": "kubai-duotone:shield",
	});
}

export default Component;
