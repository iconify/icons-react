import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/h/hen4iobmm.css';
import '../../css/m/me9u_gb5z.css';
import '../../css/b/b59flwqen.css';
import '../../css/f/fkfo3qbfg.css';
import '../../css/e/ey-iqibqg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="hen4iobmm"/><path class="me9u_gb5z"/><path class="b59flwqen"/><path class="fkfo3qbfg"/><path class="ey-iqibqg"/></g>`,
		"fallback": "fmicon:hedera-hashgraph-hbar",
	});
}

export default Component;
