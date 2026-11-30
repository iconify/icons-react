import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/a/azj37obeu.css';
import '../../css/b/bq399ntue.css';
import '../../css/l/l_xf1jbjc.css';
import '../../css/y/yc1n9ns-t.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGdJtA65ef" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="azj37obeu"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="bq399ntue"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="l_xf1jbjc"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="yc1n9ns-t"/></g></mask><rect mask="url(#SVGdJtA65ef)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:non-binary-filled",
	});
}

export default Component;
