import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/f5m4mubsg.css';
import '../../css/o/oznxev1uj.css';
import '../../css/v/v5cogkboh.css';
import '../../css/k/knwezbcwe.css';
import '../../css/i/iq7c02bsp.css';
import '../../css/n/nn4islj2r.css';
import '../../css/i/iewi-5o4o.css';
import '../../css/e/ekpdw-ouy.css';
import '../../css/y/ynb58gi1o.css';
import '../../css/f/fh1nq_b5i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="f5m4mubsg"/><circle class="oznxev1uj"/><circle class="v5cogkboh"/><circle class="knwezbcwe"/><circle class="iq7c02bsp"/><circle class="nn4islj2r"/><circle class="iewi-5o4o"/><circle class="ekpdw-ouy"/><circle class="ynb58gi1o"/><circle class="fh1nq_b5i"/></g>`,
		"fallback": "nodo:dialpad",
	});
}

export default Component;
