import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vbggzhb4x.css';
import '../../css/a/a62a6qdho.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="vbggzhb4x"/><path class="a62a6qdho"/></g>`,
		"fallback": "fmicon:forward-broken",
	});
}

export default Component;
