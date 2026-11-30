import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/u/u_cedqbzi.css';
import '../../css/b/boz1ay-3b.css';
import '../../css/u/u45s2j4gf.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGJePGB9tV" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="u_cedqbzi"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="boz1ay-3b"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="u45s2j4gf"/></g></mask><rect mask="url(#SVGJePGB9tV)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:file-symlink-filled",
	});
}

export default Component;
