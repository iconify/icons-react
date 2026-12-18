import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dza1onb6k.css';
import '../../css/f/fbzbx5b5u.css';
import '../../css/p/p02u2yb7l.css';
import '../../css/t/ta51-lbrn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="dza1onb6k"/><path class="fbzbx5b5u"/><path class="p02u2yb7l"/><path class="ta51-lbrn"/></g>`,
		"fallback": "biskit:cloud-snow",
	});
}

export default Component;
