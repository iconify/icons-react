import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/twz362wur.css';
import '../../css/z/zmnf-v__y.css';
import '../../css/t/toeul2s0d.css';
import '../../css/s/sn65q_n7a.css';
import '../../css/g/gloseqh1w.css';
import '../../css/t/te7mptb9y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="twz362wur"/><path class="zmnf-v__y"/><circle class="toeul2s0d"/><circle class="sn65q_n7a"/><circle class="gloseqh1w"/><circle class="te7mptb9y"/></g>`,
		"fallback": "nodo:hippo",
	});
}

export default Component;
