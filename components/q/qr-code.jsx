import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kocwgyb_d.css';
import '../../css/m/mht2xh61g.css';
import '../../css/f/f1glczb8q.css';
import '../../css/n/ngroj5bzb.css';
import '../../css/q/qx56o4brs.css';
import '../../css/d/dkpepqimr.css';
import '../../css/z/zsfl1cc8n.css';
import '../../css/d/dysjwr3ns.css';
import '../../css/d/dtun26cgv.css';
import '../../css/o/oyw8ft3tx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="kocwgyb_d"/><rect class="mht2xh61g"/><rect class="f1glczb8q"/><circle class="ngroj5bzb"/><circle class="qx56o4brs"/><circle class="dkpepqimr"/><circle class="zsfl1cc8n"/><circle class="dysjwr3ns"/><circle class="dtun26cgv"/><circle class="oyw8ft3tx"/></g>`,
		"fallback": "nodo:qr-code",
	});
}

export default Component;
