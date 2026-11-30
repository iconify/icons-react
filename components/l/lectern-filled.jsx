import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/n/nglxrlbai.css';
import '../../css/d/du1_n5b6u.css';
import '../../css/b/bttwujubf.css';
import '../../css/v/vvqqpu1ta.css';
import '../../css/l/lljczpmgc.css';
import '../../css/n/niumdbq7j.css';
import '../../css/i/i7ymvngtr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGTz4ZHbwj" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="nglxrlbai"/></mask><mask id="SVGbG9JvbtS" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="du1_n5b6u"/></mask><g mask="url(#SVGTz4ZHbwj)"><path class="bttwujubf"/></g><path class="vvqqpu1ta"/><g mask="url(#SVGbG9JvbtS)"><path class="lljczpmgc"/></g><path class="niumdbq7j"/><path class="i7ymvngtr"/></g>`,
		"fallback": "kineticons:lectern-filled",
	});
}

export default Component;
