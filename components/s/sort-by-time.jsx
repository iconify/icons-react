import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/virf5hb_h.css';
import '../../css/i/ipb_sh-9e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="virf5hb_h"/><path class="ipb_sh-9e"/></g>`,
		"fallback": "biskit:sort-by-time",
	});
}

export default Component;
