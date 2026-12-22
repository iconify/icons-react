import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/v/vsh9-qb_i.css';
import '../../css/t/tanfm_bpg.css';
import '../../css/h/hxp7rzg3e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="vsh9-qb_i"/><path class="tanfm_bpg"/><path class="hxp7rzg3e"/></g>`,
		"fallback": "matita:candy",
	});
}

export default Component;
