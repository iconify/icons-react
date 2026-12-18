import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/d/dccobwjld.css';
import '../../css/d/dnfrg0vkt.css';
import '../../css/o/o4z42acic.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="dccobwjld"/><path class="dnfrg0vkt"/><path class="o4z42acic"/></g>`,
		"fallback": "biskit:user-badge",
	});
}

export default Component;
