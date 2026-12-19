import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/d/d2qqsnbjy.css';
import '../../css/t/tkf4gfb4w.css';
import '../../css/b/b4wq13baw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="d2qqsnbjy"/><path class="tkf4gfb4w"/><path class="b4wq13baw"/></g>`,
		"fallback": "fmicon:call-add",
	});
}

export default Component;
