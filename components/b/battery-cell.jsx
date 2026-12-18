import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/r37myubyc.css';
import '../../css/s/s2doud65t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="r37myubyc"/><line x1="7.5" x2="16.5" y1="9" y2="9"/><path class="s2doud65t"/></g>`,
		"fallback": "nodo:battery-cell",
	});
}

export default Component;
