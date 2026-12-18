import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/v/viz64ttsi.css';
import '../../css/w/w4n30x6oz.css';
import '../../css/v/vent53b9a.css';
import '../../css/g/g68_embbg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="viz64ttsi"/><path class="w4n30x6oz"/><path class="vent53b9a"/><path class="g68_embbg"/></g>`,
		"fallback": "biskit:bill-2",
	});
}

export default Component;
