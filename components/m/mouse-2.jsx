import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/o/o9w3mwstb.css';
import '../../css/b/bkf-_7b4x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="o9w3mwstb"/><path class="bkf-_7b4x"/></g>`,
		"fallback": "biskit:mouse-2",
	});
}

export default Component;
