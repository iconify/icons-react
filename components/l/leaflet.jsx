import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkpfkubif.css';
import '../../css/t/tgq7uqbun.css';
import '../../css/w/wtgt9_efl.css';
import '../../css/h/hk_x266wd.css';
import '../../css/m/mr2nho2mw.css';
import '../../css/j/jkhnwdb-l.css';
import '../../css/c/c_f4aob7a.css';
import '../../css/c/cb1y_2bmf.css';
import '../../css/u/uyf6tlb2l.css';
import '../../css/p/plsqbmbuw.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<defs><linearGradient id="SVG6T0HTbUI" x1="16.626" x2="63.022" y1="80.939" y2="88.786" gradientUnits="userSpaceOnUse"><stop offset="0" class="dkpfkubif"/><stop offset="1" class="tgq7uqbun"/></linearGradient><linearGradient id="SVGUdjbnezJ" x1="13.596" x2="53.631" y1="75.848" y2="82.62" gradientUnits="userSpaceOnUse"><stop offset="0" class="tgq7uqbun"/><stop offset="1" class="wtgt9_efl"/></linearGradient><linearGradient id="SVGJB6aicGw" x1="-382.456" x2="-457.232" y1="-1435.178" y2="-1410.101" gradientUnits="userSpaceOnUse"><stop offset="0" class="hk_x266wd"/><stop offset="1" class="mr2nho2mw"/></linearGradient><linearGradient id="SVGxtqiAbEr" x1="-382.813" x2="-447.97" y1="-1430.538" y2="-1408.687" gradientUnits="userSpaceOnUse"><stop offset="0" class="mr2nho2mw"/><stop offset="1" class="dkpfkubif"/></linearGradient></defs><path fill="url(#SVG6T0HTbUI)" class="jkhnwdb-l"/><path fill="url(#SVGUdjbnezJ)" class="c_f4aob7a"/><path class="cb1y_2bmf"/><path fill="url(#SVGJB6aicGw)" class="uyf6tlb2l"/><path fill="url(#SVGxtqiAbEr)" class="plsqbmbuw"/>`,
		"fallback": "devicon:leaflet",
	});
}

export default Component;
