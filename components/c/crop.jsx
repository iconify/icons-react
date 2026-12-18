import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/s1bngjm4k.css';
import '../../css/k/k-iiz1xpg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="s1bngjm4k"/><path class="k-iiz1xpg"/></g>`,
		"fallback": "biskit:crop",
	});
}

export default Component;
