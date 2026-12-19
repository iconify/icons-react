import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/b/b6yfdwusi.css';
import '../../css/z/zv8byg0nn.css';
import '../../css/h/he2dzd4fd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="b6yfdwusi"/><path class="zv8byg0nn"/><path class="he2dzd4fd"/></g>`,
		"fallback": "fmicon:wing-wing",
	});
}

export default Component;
