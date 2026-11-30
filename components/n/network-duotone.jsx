import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/r/rsqk80boi.css';
import '../../css/b/b4whehnxz.css';
import '../../css/w/wa5s8y9qx.css';
import '../../css/r/rph9gkbhw.css';
import '../../css/n/n6f1xybpw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="rsqk80boi"/><path class="b4whehnxz"/><path class="wa5s8y9qx"/><path class="rph9gkbhw"/><path class="n6f1xybpw"/></g>`,
		"fallback": "kineticons:network-duotone",
	});
}

export default Component;
