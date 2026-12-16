import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/p/p579oyafd.css';
import '../../css/o/o4ryabs_c.css';
import '../../css/f/f16z4ohkc.css';
import '../../css/d/dq4rie5_r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="p579oyafd"/><path class="o4ryabs_c wm-a"/><path class="f16z4ohkc wm-k"/><path class="dq4rie5_r wm-a"/></g>`,
		"fallback": "withicons:peach-sketch",
	});
}

export default Component;
