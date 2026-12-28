import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/u3m4ybkew.css';
import '../../css/g/gx_1uobph.css';
import '../../css/w/wta-gv_fe.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="u3m4ybkew"/><path class="gx_1uobph"/><path class="wta-gv_fe"/>`,
		"fallback": "flag:th-1x1",
	});
}

export default Component;
