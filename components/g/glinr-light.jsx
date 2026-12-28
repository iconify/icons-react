import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/urkhgubou.css';
import '../../css/s/stui2mbih.css';
import '../../css/y/y5zjgnb4j.css';
import '../../css/f/fpo7-mb1j.css';
import '../../css/c/cq_ssrb2l.css';
import '../../css/q/qap0s_f5p.css';
import '../../css/e/evi66acvi.css';
import '../../css/o/o51hp6jox.css';
import '../../css/q/qksq_ubpp.css';
import '../../css/d/dvmdgvbqh.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<defs><radialGradient id="SVGy40Htc0k" cx=".32" cy=".16" r=".7"><stop offset="0" class="urkhgubou"/><stop offset="1" class="stui2mbih"/></radialGradient><linearGradient id="SVGTzFUhd4U" x1="0" x2="0" y1="0" y2="1"><stop offset="0" class="y5zjgnb4j"/><stop offset="1" class="fpo7-mb1j"/></linearGradient><clipPath id="SVGp52Guctp"><path class="cq_ssrb2l"/></clipPath></defs><path class="qap0s_f5p"/><path fill="url(#SVGTzFUhd4U)" class="cq_ssrb2l"/><g clip-path="url(#SVGp52Guctp)"><path class="evi66acvi"/><path class="o51hp6jox"/><path fill="url(#SVGy40Htc0k)" class="qksq_ubpp"/></g><path class="dvmdgvbqh"/>`,
		"fallback": "thesvg-color:glinr-light",
	});
}

export default Component;
