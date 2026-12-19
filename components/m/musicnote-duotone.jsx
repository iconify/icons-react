import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/f/fkaq_2b3s.css';
import '../../css/z/z0f5wub1w.css';
import '../../css/z/zp3wwwc9c.css';
import '../../css/x/xieaqxb5x.css';
import '../../css/w/wnj33xfzs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="fkaq_2b3s"/><path class="z0f5wub1w"/></g><path class="zp3wwwc9c"/><path class="xieaqxb5x"/><path class="wnj33xfzs"/></g>`,
		"fallback": "fmicon:musicnote-duotone",
	});
}

export default Component;
