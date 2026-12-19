import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/pn9d1jbtx.css';
import '../../css/w/whdz10bmu.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/d/d_ke-dnmg.css';
import '../../css/u/udwpsccib.css';
import '../../css/o/odlh506ks.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="pn9d1jbtx"/><path class="whdz10bmu"/><g class="n52mgrb1s"><path class="d_ke-dnmg"/><path class="udwpsccib"/><path class="odlh506ks"/></g></g>`,
		"fallback": "fmicon:eraser-twotone",
	});
}

export default Component;
