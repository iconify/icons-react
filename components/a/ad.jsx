import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/znt9-acgk.css';
import '../../css/c/clmpmgbmu.css';
import '../../css/p/p5zs01_br.css';
import '../../css/z/zict2q9lv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="znt9-acgk"/><path class="clmpmgbmu"/><path class="p5zs01_br"/><path class="zict2q9lv"/></g>`,
		"fallback": "kineticons:ad",
	});
}

export default Component;
