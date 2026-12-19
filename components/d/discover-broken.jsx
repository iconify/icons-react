import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/iq9wu_b6c.css';
import '../../css/a/a9n-t_b2w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="iq9wu_b6c"/><path class="a9n-t_b2w"/></g>`,
		"fallback": "fmicon:discover-broken",
	});
}

export default Component;
