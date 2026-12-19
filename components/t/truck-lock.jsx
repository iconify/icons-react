import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/a_nc1acfs.css';
import '../../css/k/kz43o5b3y.css';
import '../../css/k/kr2dpl6qb.css';
import '../../css/n/n302ekb1i.css';
import '../../css/y/yy_cf3bqy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="a_nc1acfs"/><circle class="kz43o5b3y"/><circle class="kr2dpl6qb"/><rect class="n302ekb1i"/><path class="yy_cf3bqy"/></g>`,
		"fallback": "siunta:truck-lock",
	});
}

export default Component;
