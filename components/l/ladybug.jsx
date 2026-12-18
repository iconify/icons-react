import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kbcj3-b8n.css';
import '../../css/k/kevvmobiq.css';
import '../../css/s/s0aoltb_c.css';
import '../../css/g/gf99ybb5p.css';
import '../../css/f/ffs3uqb5j.css';
import '../../css/o/odqfz8b5y.css';
import '../../css/r/r-n1t906y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="kbcj3-b8n"/><path class="kevvmobiq"/><line x1="12" x2="12" y1="6.75" y2="20.75"/><path class="s0aoltb_c"/><circle class="gf99ybb5p"/><circle class="ffs3uqb5j"/><circle class="odqfz8b5y"/><circle class="r-n1t906y"/></g>`,
		"fallback": "nodo:ladybug",
	});
}

export default Component;
