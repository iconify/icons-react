import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/gdppoqbrb.css';
import '../../css/r/r1f1s9nql.css';
import '../../css/y/y6e3kecwn.css';
import '../../css/k/kcqc_zb0w.css';
import '../../css/u/uo_t3hg_y.css';
import '../../css/a/ah22z-bzy.css';
import '../../css/s/svm24sbvp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="gdppoqbrb"/><path class="r1f1s9nql"/><path class="y6e3kecwn"/><path class="kcqc_zb0w"/><path class="gdppoqbrb"/><path class="uo_t3hg_y"/><path class="ah22z-bzy"/><path class="svm24sbvp"/></g>`,
		"fallback": "kineticons:university-duotone",
	});
}

export default Component;
