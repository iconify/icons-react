import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pqnxu8y4o.css';
import '../../css/b/bevh3fbsh.css';
import '../../css/u/ul7_1cc-m.css';
import '../../css/w/wq4wvli5b.css';
import '../../css/q/q3mndeb5w.css';
import '../../css/v/v_thlpbuf.css';

const viewBox = {"width":96,"height":96,"left":12,"top":12};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGVyP0IefB" x1="0" x2="1" y1="0" y2="1"><stop offset="0" class="pqnxu8y4o"/><stop offset="1" class="bevh3fbsh"/></linearGradient><filter id="SVG8CZz3cHq" width="180%" height="180%" x="-40%" y="-40%"><feGaussianBlur stdDeviation="2.6"/></filter></defs><path fill="url(#SVGVyP0IefB)" stroke="url(#SVGVyP0IefB)" class="ul7_1cc-m"/><g filter="url(#SVG8CZz3cHq)" class="wq4wvli5b"><path class="q3mndeb5w"/></g><path class="v_thlpbuf"/></g>`,
		"fallback": "thesvg-color:virastack",
	});
}

export default Component;
