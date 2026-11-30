import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/k/kj7yn7brs.css';
import '../../css/h/he7cpnbxn.css';
import '../../css/b/b_6ez9u7f.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG7zV5OO8E" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="kj7yn7brs"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="he7cpnbxn"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="b_6ez9u7f"/></g></mask><rect mask="url(#SVG7zV5OO8E)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:arrow-left-from-line-filled",
	});
}

export default Component;
