import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/g/gj6xsnbev.css';
import '../../css/b/bpw_1woau.css';
import '../../css/r/rsqk80boi.css';
import '../../css/b/b4whehnxz.css';
import '../../css/w/wa5s8y9qx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="gj6xsnbev"/><path class="bpw_1woau"/><path class="rsqk80boi"/><path class="b4whehnxz"/><path class="wa5s8y9qx"/></g>`,
		"fallback": "kineticons:flowchart-duotone",
	});
}

export default Component;
