import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/r/rjvkm9b_v.css';
import '../../css/c/c1si20bso.css';
import '../../css/p/pq4sehqmt.css';
import '../../css/e/ewzp9boys.css';
import '../../css/b/bcbvcub4z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="rjvkm9b_v"/><path class="c1si20bso"/><path class="pq4sehqmt"/><path class="ewzp9boys"/><path class="bcbvcub4z"/></g>`,
		"fallback": "kineticons:whole-word-duotone",
	});
}

export default Component;
