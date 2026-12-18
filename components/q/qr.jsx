import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/oaook8-ii.css';
import '../../css/m/m_s39muur.css';
import '../../css/a/ahwo1xb3s.css';
import '../../css/p/ps57dz17l.css';
import '../../css/u/u0natubjr.css';
import '../../css/g/gn2rjkbwu.css';
import '../../css/l/l-gyv1b7w.css';
import '../../css/u/u4ygykb1z.css';
import '../../css/l/l8czhrb8s.css';
import '../../css/i/i9c70tutg.css';
import '../../css/l/lklrbacji.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="oaook8-ii"/><path class="m_s39muur"/><path class="ahwo1xb3s"/><path class="ps57dz17l"/><path class="u0natubjr"/><path class="gn2rjkbwu"/><path class="l-gyv1b7w"/><path class="u4ygykb1z"/><path class="l8czhrb8s"/><path class="i9c70tutg"/><path class="lklrbacji"/>`,
		"fallback": "pikaicons:qr",
	});
}

export default Component;
