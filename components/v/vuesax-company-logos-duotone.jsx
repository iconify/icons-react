import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/w/w35yin4ty.css';
import '../../css/d/dkjombb-g.css';
import '../../css/b/brkfqjbwm.css';
import '../../css/p/p0rc9fbyo.css';
import '../../css/j/jowq2db-l.css';
import '../../css/l/l50ys6e0d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="w35yin4ty"/><path class="dkjombb-g"/><path class="brkfqjbwm"/></g><path class="p0rc9fbyo"/><path class="jowq2db-l"/><path class="l50ys6e0d"/></g>`,
		"fallback": "fmicon:vuesax-company-logos-duotone",
	});
}

export default Component;
