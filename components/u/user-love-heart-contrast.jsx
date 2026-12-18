import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zr9vd4-ii.css';
import '../../css/y/yaww8xbhy.css';
import '../../css/m/mab0tkbyn.css';
import '../../css/r/r1_gspo-p.css';
import '../../css/m/mho7v5x6j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="zr9vd4-ii"><path class="yaww8xbhy"/><path class="mab0tkbyn"/><path class="r1_gspo-p"/></g><path class="mho7v5x6j"/>`,
		"fallback": "pikaicons:user-love-heart-contrast",
	});
}

export default Component;
