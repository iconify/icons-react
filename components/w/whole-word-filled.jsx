import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/r/rjvkm9b_v.css';
import '../../css/c/c1si20bso.css';
import '../../css/p/pq4sehqmt.css';
import '../../css/e/ewzp9boys.css';
import '../../css/b/bcbvcub4z.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGjFQBhXNO" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="rjvkm9b_v"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="c1si20bso"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="pq4sehqmt"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ewzp9boys"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="bcbvcub4z"/></g></mask><rect mask="url(#SVGjFQBhXNO)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:whole-word-filled",
	});
}

export default Component;
