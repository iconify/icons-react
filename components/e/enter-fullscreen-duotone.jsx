import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/us8i2fw4v.css';
import '../../css/u/un9eepbhe.css';
import '../../css/v/vq6zc1njy.css';
import '../../css/w/wvrc77bdw.css';
import '../../css/v/vkg6wz7io.css';
import '../../css/j/jy50pbp7z.css';
import '../../css/g/gkax-vi4z.css';
import '../../css/v/vbd-33-vf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="us8i2fw4v"/><path class="un9eepbhe"/><path class="vq6zc1njy"/><path class="wvrc77bdw"/><path class="vkg6wz7io"/><path class="jy50pbp7z"/><path class="gkax-vi4z"/><path class="vbd-33-vf"/></g>`,
		"fallback": "kineticons:enter-fullscreen-duotone",
	});
}

export default Component;
