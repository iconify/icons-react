import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/f/f_38t5bps.css';
import '../../css/o/okyhixbgj.css';
import '../../css/a/amdrbnbnm.css';
import '../../css/s/swztyac2o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="f_38t5bps"/><path class="okyhixbgj"/><path class="amdrbnbnm"/><path class="swztyac2o"/></g>`,
		"fallback": "matita:signal",
	});
}

export default Component;
