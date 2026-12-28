import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fih02ebhs.css';
import '../../css/s/stui2mbih.css';
import '../../css/v/vabo01plu.css';
import '../../css/w/wjy2ltb-l.css';
import '../../css/c/cq_ssrb2l.css';
import '../../css/b/b0qj_r0nv.css';
import '../../css/g/g4cztcc7w.css';
import '../../css/o/o51hp6jox.css';
import '../../css/q/qksq_ubpp.css';
import '../../css/v/vb9xngbgr.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<defs><radialGradient id="SVGyHGcyZ1H" cx=".32" cy=".16" r=".7"><stop offset="0" class="fih02ebhs"/><stop offset="1" class="stui2mbih"/></radialGradient><linearGradient id="SVGmFagXcYN" x1="0" x2="0" y1="0" y2="1"><stop offset="0" class="vabo01plu"/><stop offset="1" class="wjy2ltb-l"/></linearGradient><clipPath id="SVGp52Guctp"><path class="cq_ssrb2l"/></clipPath></defs><path class="b0qj_r0nv"/><path fill="url(#SVGmFagXcYN)" class="cq_ssrb2l"/><g clip-path="url(#SVGp52Guctp)"><path class="g4cztcc7w"/><path class="o51hp6jox"/><path fill="url(#SVGyHGcyZ1H)" class="qksq_ubpp"/></g><path class="vb9xngbgr"/>`,
		"fallback": "thesvg-color:glinr-dark",
	});
}

export default Component;
