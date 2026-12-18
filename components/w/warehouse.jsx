import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/h7bwgltxm.css';
import '../../css/r/r4ka4wblm.css';
import '../../css/s/s8rfwpbau.css';
import '../../css/k/krtzt1liu.css';
import '../../css/m/mjgpoebvm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="h7bwgltxm"/><path class="r4ka4wblm"/><path class="s8rfwpbau"/><path class="krtzt1liu"/><path class="mjgpoebvm"/></g>`,
		"fallback": "biskit:warehouse",
	});
}

export default Component;
