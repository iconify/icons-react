import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/j8_7_znbm.css';
import '../../css/f/ffs26fbkv.css';
import '../../css/g/gl3o38_gx.css';
import '../../css/u/umj6y3bda.css';
import '../../css/r/rmjr13bgi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="j8_7_znbm"/><path class="ffs26fbkv"/><path class="gl3o38_gx"/><path class="umj6y3bda"/><path class="rmjr13bgi"/><path class="j8_7_znbm"/></g>`,
		"fallback": "kineticons:wallpaper-duotone",
	});
}

export default Component;
