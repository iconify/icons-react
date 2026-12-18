import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/b795vobfp.css';
import '../../css/r/rqr4eobpa.css';
import '../../css/v/vp4n_qhci.css';
import '../../css/k/k3u07kbhq.css';
import '../../css/i/ifym7ib0j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="b795vobfp"/><rect class="rqr4eobpa"/><path class="vp4n_qhci"/><circle class="k3u07kbhq"/><circle class="ifym7ib0j"/></g>`,
		"fallback": "nodo:data-center",
	});
}

export default Component;
