import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/q/qjomcnbwj.css';
import '../../css/m/mq-72wbdu.css';
import '../../css/p/poxzp7yng.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="qjomcnbwj"/><path class="mq-72wbdu"/><path class="poxzp7yng"/></g>`,
		"fallback": "fmicon:triangle-company-logos-broken",
	});
}

export default Component;
