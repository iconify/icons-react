import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/cou8yo-5y.css';
import '../../css/o/ot_cmtu_s.css';
import '../../css/a/a_o8hy1wq.css';
import '../../css/e/e-9r19gtm.css';
import '../../css/v/vxx9qu3om.css';
import '../../css/i/iugk-7bxf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="cou8yo-5y"/><path class="ot_cmtu_s"/><path class="a_o8hy1wq"/><path class="e-9r19gtm"/><path class="vxx9qu3om"/><path class="iugk-7bxf"/><path class="ot_cmtu_s"/><path class="a_o8hy1wq"/></g>`,
		"fallback": "kineticons:van-duotone",
	});
}

export default Component;
