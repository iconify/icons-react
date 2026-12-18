import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/r/rj2-2v3gg.css';
import '../../css/p/pv_466b3j.css';
import '../../css/r/rb2qadcui.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="rj2-2v3gg"/><path class="pv_466b3j"/><path class="rb2qadcui"/></g>`,
		"fallback": "biskit:message-text-right",
	});
}

export default Component;
