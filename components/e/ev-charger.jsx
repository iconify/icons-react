import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rqv3qob5n.css';
import '../../css/x/xv79v9b_z.css';
import '../../css/b/b02lc6buo.css';
import '../../css/h/hp418zvdt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="rqv3qob5n"/><path class="xv79v9b_z"/><path class="b02lc6buo"/><path class="hp418zvdt"/></g>`,
		"fallback": "biskit:ev-charger",
	});
}

export default Component;
