import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/n/nfrr6qb4w.css';
import '../../css/z/zy6n7d8ee.css';
import '../../css/k/kxld8eb0s.css';
import '../../css/m/mokf98bum.css';
import '../../css/e/ey-iqibqg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><g class="n52mgrb1s"><path class="nfrr6qb4w"/><path class="zy6n7d8ee"/><path class="kxld8eb0s"/><path class="mokf98bum"/></g><path class="ey-iqibqg"/></g>`,
		"fallback": "fmicon:hedera-hashgraph-hbar-twotone",
	});
}

export default Component;
