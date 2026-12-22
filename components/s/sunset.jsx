import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/g/gv3se5byp.css';
import '../../css/k/kln3-rbyk.css';
import '../../css/e/eajg8ob5l.css';
import '../../css/h/h3c9n-gig.css';
import '../../css/o/okv_kzb0j.css';
import '../../css/j/jjxi1ebyk.css';
import '../../css/y/y_u5occfy.css';
import '../../css/g/gli_k6bur.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="gv3se5byp"/><path class="kln3-rbyk"/><path class="eajg8ob5l"/><path class="h3c9n-gig"/><path class="okv_kzb0j"/><path class="jjxi1ebyk"/><path class="y_u5occfy"/><path class="gli_k6bur"/></g>`,
		"fallback": "matita:sunset",
	});
}

export default Component;
