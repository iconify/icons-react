import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gak_orf9g.css';
import '../../css/w/wvshffb1c.css';
import '../../css/q/qinp7gpoh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="gak_orf9g"/><path class="wvshffb1c"/><path class="qinp7gpoh"/></g>`,
		"fallback": "nodo:snail",
	});
}

export default Component;
