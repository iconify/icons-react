import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/l1uw7jbcb.css';
import '../../css/a/ax0y5yb0y.css';
import '../../css/o/o4n3lsb5m.css';
import '../../css/i/i1el7wunl.css';
import '../../css/o/ovd23375v.css';
import '../../css/g/gixp1pb0g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="l1uw7jbcb"/><path class="ax0y5yb0y"/><path class="ax0y5yb0y"/><path class="o4n3lsb5m"/><path class="i1el7wunl"/><path class="ovd23375v"/><path class="gixp1pb0g"/></g>`,
		"fallback": "kineticons:chess-duotone",
	});
}

export default Component;
