import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/w/wd31hq_um.css';
import '../../css/g/g4l6lubog.css';
import '../../css/i/iyv6kyhvp.css';
import '../../css/r/rgyv51_vz.css';
import '../../css/h/h8on4ebrk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="wd31hq_um wm-shadow"/><path class="g4l6lubog"/><path class="iyv6kyhvp"/><path class="rgyv51_vz"/><path class="h8on4ebrk"/></g>`,
		"fallback": "withicons-retro:whistle",
	});
}

export default Component;
