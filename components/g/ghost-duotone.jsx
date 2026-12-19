import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/z/zgib97-et.css';
import '../../css/c/c9298xbwj.css';
import '../../css/l/lhxwnpb9x.css';
import '../../css/n/nilr7ob3o.css';
import '../../css/c/cgl85xbjd.css';
import '../../css/p/p-e08gbst.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="zgib97-et"/><path class="c9298xbwj"/><path class="lhxwnpb9x"/></g><path class="nilr7ob3o"/><path class="cgl85xbjd"/><path class="p-e08gbst"/></g>`,
		"fallback": "fmicon:ghost-duotone",
	});
}

export default Component;
