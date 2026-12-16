import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/k/kcp-kjbnt.css';
import '../../css/v/vu98xknnd.css';
import '../../css/l/ldpt-zgyy.css';
import '../../css/h/h8jdjyv6u.css';
import '../../css/v/vq2npok8g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="kcp-kjbnt wm-shadow"/><path class="vu98xknnd wm-shadow"/><path class="ldpt-zgyy"/><path class="h8jdjyv6u"/><path class="vq2npok8g"/></g>`,
		"fallback": "withicons-brutal:heart-pair",
	});
}

export default Component;
