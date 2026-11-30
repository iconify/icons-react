import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/o/oboj3v8ox.css';
import '../../css/u/u8q83pv6h.css';
import '../../css/j/j2ra2f0cy.css';
import '../../css/s/s7lmb3t9n.css';
import '../../css/d/d00btab3p.css';
import '../../css/r/r3vnx-b3l.css';
import '../../css/e/e1wydoekc.css';
import '../../css/a/a-salgpgm.css';
import '../../css/p/p3-ghccff.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="oboj3v8ox"/><path class="u8q83pv6h"/><path class="j2ra2f0cy"/><path class="s7lmb3t9n"/><path class="d00btab3p"/><path class="r3vnx-b3l"/><path class="e1wydoekc"/><path class="a-salgpgm"/><path class="p3-ghccff"/></g>`,
		"fallback": "kineticons:replace-all-duotone",
	});
}

export default Component;
