import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/j8_7_znbm.css';
import '../../css/z/z5_pulbqu.css';
import '../../css/f/ffs26fbkv.css';
import '../../css/g/gl3o38_gx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="j8_7_znbm"/><path class="z5_pulbqu"/><path class="ffs26fbkv"/><path class="gl3o38_gx"/><path class="j8_7_znbm"/></g>`,
		"fallback": "kineticons:monitor-play-duotone",
	});
}

export default Component;
