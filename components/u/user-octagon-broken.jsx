import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kswn6t37c.css';
import '../../css/w/wgxoqac6h.css';
import '../../css/c/cmy-ggb5k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="kswn6t37c"/><path class="wgxoqac6h"/><path class="cmy-ggb5k"/></g>`,
		"fallback": "fmicon:user-octagon-broken",
	});
}

export default Component;
