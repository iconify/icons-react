import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/b/bw00ntb7l.css';
import '../../css/l/lmm2c_bxq.css';
import '../../css/z/z9m5cpbar.css';
import '../../css/a/a28qy_b-w.css';
import '../../css/t/to9rd8bqg.css';
import '../../css/f/f21qdeb7h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGHYg4CeEw" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="bw00ntb7l"/><path class="lmm2c_bxq"/></mask><g mask="url(#SVGHYg4CeEw)"><path class="z9m5cpbar"/><path class="a28qy_b-w"/><path class="to9rd8bqg"/></g><path class="f21qdeb7h"/></g>`,
		"fallback": "kineticons:clipboard-plus-filled",
	});
}

export default Component;
