import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/z3zjqacak.css';
import '../../css/g/gezclkfri.css';
import '../../css/o/o-f6flb3q.css';
import '../../css/t/t61vz8bhg.css';
import '../../css/u/uker-0bgq.css';
import '../../css/m/mhdk0qb7n.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="z3zjqacak"/><path class="gezclkfri"/><path class="o-f6flb3q"/><path class="t61vz8bhg"/><circle class="uker-0bgq"/><path class="mhdk0qb7n"/>`,
		"fallback": "selfhst:trivy",
	});
}

export default Component;
