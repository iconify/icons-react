import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fj-6xh4wb.css';
import '../../css/p/pf67rwb4w.css';
import '../../css/x/xmq45zs8n.css';
import '../../css/s/sz0kxzb4t.css';
import '../../css/w/wibkd91cj.css';
import '../../css/x/xee-89gou.css';
import '../../css/u/uyd5p2b2z.css';
import '../../css/p/p6qzyj1ym.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><g class="fj-6xh4wb"><path class="pf67rwb4w"/><path class="xmq45zs8n"/></g><path class="sz0kxzb4t"/><path class="wibkd91cj"/><path class="xee-89gou"/><path class="uyd5p2b2z"/><path class="p6qzyj1ym"/></g>`,
		"fallback": "fmicon:wallet-add-2-twotone",
	});
}

export default Component;
