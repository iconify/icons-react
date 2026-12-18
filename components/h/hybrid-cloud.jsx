import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wlv221bdu.css';
import '../../css/a/ax6elwp0i.css';
import '../../css/y/ym5xw6bhq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wlv221bdu"/><rect class="ax6elwp0i"/><line x1="5.75" x2="8.75" y1="14" y2="14"/><line x1="5.75" x2="8.75" y1="17.5" y2="17.5"/><path class="ym5xw6bhq"/></g>`,
		"fallback": "nodo:hybrid-cloud",
	});
}

export default Component;
