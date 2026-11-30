import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/u/u4eucviwo.css';
import '../../css/e/er3o4zb0z.css';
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
		"content": `<g class="dt0cm9dhy"><mask id="SVGAhDzxdXx" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="u4eucviwo"/><path class="er3o4zb0z"/></mask><g mask="url(#SVGAhDzxdXx)"><path class="z9m5cpbar"/><path class="a28qy_b-w"/><path class="to9rd8bqg"/></g><path class="f21qdeb7h"/></g>`,
		"fallback": "kineticons:clipboard-x-filled",
	});
}

export default Component;
