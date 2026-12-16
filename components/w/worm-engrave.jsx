import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/j/j2muwcb2f.css';
import '../../css/r/rqq_b4r7v.css';
import '../../css/a/ajbnrkxpp.css';
import '../../css/i/i050mfion.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="j2muwcb2f"/><path class="rqq_b4r7v wm-shadow"/><path class="ajbnrkxpp"/><path class="i050mfion wm-k"/></g>`,
		"fallback": "withicons:worm-engrave",
	});
}

export default Component;
