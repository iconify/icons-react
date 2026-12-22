import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/m/mreuc5brh.css';
import '../../css/w/w63aelb5i.css';
import '../../css/p/pfjv3r7kf.css';
import '../../css/d/d10x6-bzx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="mreuc5brh"/><path class="w63aelb5i"/><path class="pfjv3r7kf"/><path class="d10x6-bzx"/></g>`,
		"fallback": "matita:swatch-book",
	});
}

export default Component;
