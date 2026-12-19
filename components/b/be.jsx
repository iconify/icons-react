import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/in1dviszv.css';
import '../../css/q/quh5fvlbg.css';
import '../../css/g/giqode_iw.css';
import '../../css/b/b6kbvczwl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="in1dviszv"><path class="quh5fvlbg"/><path class="giqode_iw"/><path class="b6kbvczwl"/></g>`,
		"fallback": "fmicon:be",
	});
}

export default Component;
