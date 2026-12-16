import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/amlw7iv8t.css';
import '../../css/g/gjil53bha.css';
import '../../css/f/fs3jhybjb.css';
import '../../css/v/v06nwygdr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="amlw7iv8t"/><path class="gjil53bha wm-a"/><circle class="fs3jhybjb wm-a"/><path class="v06nwygdr wm-a"/></g>`,
		"fallback": "withicons:ice-cream-bowl",
	});
}

export default Component;
