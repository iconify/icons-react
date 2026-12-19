import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yfpcdpbak.css';
import '../../css/g/gzn_f-p6u.css';
import '../../css/u/ui5ip2gxt.css';
import '../../css/i/i6_0l0yog.css';
import '../../css/h/ht03dn9xp.css';
import '../../css/f/fkz8vdh3o.css';
import '../../css/e/e95-qsb5f.css';
import '../../css/g/g7faa2bnd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yfpcdpbak"/><path class="gzn_f-p6u"/><path class="ui5ip2gxt"/><path class="i6_0l0yog"/></g><path class="ht03dn9xp"/><path class="fkz8vdh3o"/><path class="e95-qsb5f"/><path class="g7faa2bnd"/></g>`,
		"fallback": "fmicon:path-square-duotone",
	});
}

export default Component;
