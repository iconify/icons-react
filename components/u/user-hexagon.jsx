import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/h/hquwynbbz.css';
import '../../css/w/w1fmrkb0u.css';
import '../../css/b/b-n8jybyg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="hquwynbbz"/><path class="w1fmrkb0u"/><path class="b-n8jybyg"/></g>`,
		"fallback": "biskit:user-hexagon",
	});
}

export default Component;
