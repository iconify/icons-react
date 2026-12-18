import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/ym_yte0ou.css';
import '../../css/l/lxqdbpbzn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ym_yte0ou"/><path class="lxqdbpbzn"/></g>`,
		"fallback": "biskit:arrow-down-long",
	});
}

export default Component;
