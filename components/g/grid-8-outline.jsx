import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ew6244cld.css';
import '../../css/s/sg-x31bdb.css';
import '../../css/k/ks2_r6bra.css';
import '../../css/g/ghlgp0boq.css';
import '../../css/f/fqrcjl7eb.css';
import '../../css/a/abvd96brc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ew6244cld"/><path class="sg-x31bdb"/><path class="ks2_r6bra"/><path class="ghlgp0boq"/><path class="fqrcjl7eb"/><path class="abvd96brc"/></g>`,
		"fallback": "fmicon:grid-8-outline",
	});
}

export default Component;
