import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/o/orqso6b1c.css';
import '../../css/a/ao68kdbhk.css';
import '../../css/i/it-bbk07v.css';
import '../../css/l/l5y3qehpz.css';
import '../../css/w/w8n18ru6h.css';
import '../../css/o/o-99zybwe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGbhT4yCsy" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="orqso6b1c"/><path class="ao68kdbhk"/></mask><g mask="url(#SVGbhT4yCsy)"><path class="it-bbk07v"/><path class="l5y3qehpz"/><path class="w8n18ru6h"/><path class="o-99zybwe"/></g></g>`,
		"fallback": "kineticons:footprints-filled",
	});
}

export default Component;
