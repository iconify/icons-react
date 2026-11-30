import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/h/h2lqqcctq.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/a/a5tgygblr.css';
import '../../css/x/x3sflacnk.css';
import '../../css/a/a3r83ly1q.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGyJGCs6eX" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="h2lqqcctq"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="sxs-rfblv"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="a5tgygblr"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="x3sflacnk"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="a3r83ly1q"/></g></mask><rect mask="url(#SVGyJGCs6eX)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:lightbulb-off-filled",
	});
}

export default Component;
