import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qkllh3m2d.css';
import '../../css/a/a9n-t_b2w.css';
import '../../css/i/i_twe4bxo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qkllh3m2d"/><path class="a9n-t_b2w"/><path class="i_twe4bxo"/></g>`,
		"fallback": "fmicon:instagram",
	});
}

export default Component;
