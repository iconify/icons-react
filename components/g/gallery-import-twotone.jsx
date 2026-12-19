import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/s__8w9brr.css';
import '../../css/a/anbeooe_n.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/t/tqiyn17vz.css';
import '../../css/q/q-igh4bfr.css';
import '../../css/a/aqt_srb8c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="s__8w9brr"/><path class="anbeooe_n"/><g class="n52mgrb1s"><path class="tqiyn17vz"/><path class="q-igh4bfr"/></g><path class="aqt_srb8c"/></g>`,
		"fallback": "fmicon:gallery-import-twotone",
	});
}

export default Component;
