import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/f/fublu0bvf.css';
import '../../css/v/v6y988unk.css';
import '../../css/n/nwet6ocrw.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGhyqFndLQ" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="fublu0bvf"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="v6y988unk"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="nwet6ocrw"/></g></mask><rect mask="url(#SVGhyqFndLQ)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:brush-filled",
	});
}

export default Component;
