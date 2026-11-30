import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/c/cpzc-_nnh.css';
import '../../css/g/gm1g0bbdw.css';
import '../../css/l/l7tz4wtzp.css';
import '../../css/l/le55sybqk.css';
import '../../css/o/odu51tbkx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="cpzc-_nnh"/><path class="gm1g0bbdw"/><path class="l7tz4wtzp"/><path class="le55sybqk"/><path class="odu51tbkx"/></g>`,
		"fallback": "kineticons:orbit-duotone",
	});
}

export default Component;
