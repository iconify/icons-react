import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/n/nj16oj5pc.css';
import '../../css/p/pbn8dtvof.css';
import '../../css/v/vze4wuf6n.css';
import '../../css/j/jlnml0bwi.css';
import '../../css/i/ia7bsjjqh.css';
import '../../css/h/hxkpyg88h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="nj16oj5pc wm-deco"/><path class="pbn8dtvof wm-deco"/><path class="vze4wuf6n wm-deco"/><path class="jlnml0bwi wm-k"/><path class="ia7bsjjqh wm-a"/><path class="hxkpyg88h wm-a"/></g>`,
		"fallback": "withicons:person-cycling-blueprint",
	});
}

export default Component;
