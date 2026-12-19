import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/h/hzw9amucq.css';
import '../../css/z/zpd7vkb3b.css';
import '../../css/p/pqoej7s6p.css';
import '../../css/f/finqymbdi.css';
import '../../css/i/ixvube-2r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="hzw9amucq"/><path class="zpd7vkb3b"/><path class="pqoej7s6p"/><path class="finqymbdi"/><path class="ixvube-2r"/></g>`,
		"fallback": "fmicon:illustrator",
	});
}

export default Component;
