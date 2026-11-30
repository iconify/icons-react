import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/z/z1_2f3d9v.css';
import '../../css/h/hhl6m7h4m.css';
import '../../css/x/xzwnk0dnv.css';
import '../../css/e/e68h271iz.css';
import '../../css/o/ogac021hk.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGgAA9ndjp" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="z1_2f3d9v"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="hhl6m7h4m"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="xzwnk0dnv"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="e68h271iz"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ogac021hk"/></g></mask><rect mask="url(#SVGgAA9ndjp)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:git-pull-request-create-filled",
	});
}

export default Component;
