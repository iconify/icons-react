import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/l3712yj6u.css';
import '../../css/y/y79koqb6r.css';
import '../../css/s/s2ax9ibfb.css';
import '../../css/j/j-fhufsmi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="l3712yj6u"/><rect class="y79koqb6r"/><circle class="s2ax9ibfb"/><circle class="j-fhufsmi"/></g>`,
		"fallback": "nodo:dash-cam",
	});
}

export default Component;
