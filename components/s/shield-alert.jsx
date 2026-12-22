import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/g/gbbt2z88p.css';
import '../../css/r/r55z6sb2f.css';
import '../../css/w/wo3f5uhiw.css';
import '../../css/f/fytds-dzo.css';
import '../../css/n/ngh-00bck.css';
import '../../css/f/ff67ypbnm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="gbbt2z88p"/><path class="r55z6sb2f"/><path class="wo3f5uhiw"/><path class="fytds-dzo"/><path class="ngh-00bck"/><path class="ff67ypbnm"/></g>`,
		"fallback": "matita:shield-alert",
	});
}

export default Component;
