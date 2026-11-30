import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/b/b46sa4a8b.css';
import '../../css/i/i9vkbabus.css';
import '../../css/r/rt-_ciojp.css';
import '../../css/a/a-drc0bmd.css';
import '../../css/n/n73pbuwgr.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG379wQdnK" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="b46sa4a8b"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="i9vkbabus"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="rt-_ciojp"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="a-drc0bmd"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="n73pbuwgr"/></g></mask><rect mask="url(#SVG379wQdnK)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:git-merge-conflict-filled",
	});
}

export default Component;
