import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/j8_7_znbm.css';
import '../../css/n/nboupi-0k.css';
import '../../css/p/phs3_-b2c.css';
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
		"content": `<g class="dt0cm9dhy"><path class="j8_7_znbm"/><path class="nboupi-0k"/><path class="phs3_-b2c"/><path class="j8_7_znbm"/><path class="ffs26fbkv"/><path class="gl3o38_gx"/></g>`,
		"fallback": "kineticons:monitor-x-duotone",
	});
}

export default Component;
