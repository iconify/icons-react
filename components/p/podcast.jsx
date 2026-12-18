import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/x95u3i76p.css';
import '../../css/a/aecku2btw.css';
import '../../css/x/xet0iybws.css';
import '../../css/e/e_f4gkj_y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="x95u3i76p"/><path class="aecku2btw"/><path class="xet0iybws"/><path class="e_f4gkj_y"/></g>`,
		"fallback": "biskit:podcast",
	});
}

export default Component;
