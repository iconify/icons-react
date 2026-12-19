import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/a/aqsv5ib0z.css';
import '../../css/b/beene2b4z.css';
import '../../css/i/icz10ikhc.css';
import '../../css/g/g7faa2bnd.css';
import '../../css/q/q7k8f7bec.css';
import '../../css/s/siswo8bzq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="aqsv5ib0z"/><path class="beene2b4z"/><path class="icz10ikhc"/></g><path class="g7faa2bnd"/><path class="q7k8f7bec"/><path class="siswo8bzq"/></g>`,
		"fallback": "fmicon:gallery-duotone",
	});
}

export default Component;
