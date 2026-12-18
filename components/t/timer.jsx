import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/evd_udn_h.css';
import '../../css/b/bjjj0lbmb.css';
import '../../css/n/nhzvwga3e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="evd_udn_h"/><path class="bjjj0lbmb"/><path class="nhzvwga3e"/></g>`,
		"fallback": "biskit:timer",
	});
}

export default Component;
