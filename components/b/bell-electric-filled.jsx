import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/n/n3m4uqbpr.css';
import '../../css/z/zkwe7db6m.css';
import '../../css/q/q-_ckfbcu.css';
import '../../css/w/w67d0y2kw.css';
import '../../css/o/obei91bjj.css';
import '../../css/n/ni1a2ofqy.css';
import '../../css/l/lt8z5mb5z.css';
import '../../css/x/x1ob79bfs.css';
import '../../css/g/g7pj-7bbe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGS6mIQeLH" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="n3m4uqbpr"/></mask><g mask="url(#SVGS6mIQeLH)"><path class="zkwe7db6m"/><path class="q-_ckfbcu"/><path class="w67d0y2kw"/><path class="obei91bjj"/><path class="ni1a2ofqy"/><path class="lt8z5mb5z"/></g><path class="x1ob79bfs"/><path class="g7pj-7bbe"/></g>`,
		"fallback": "kineticons:bell-electric-filled",
	});
}

export default Component;
