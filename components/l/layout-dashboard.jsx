import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/ywfa-8bzf.css';
import '../../css/k/kd2nhv--c.css';
import '../../css/a/aiaoxcj2e.css';
import '../../css/g/g7zl5n10j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ywfa-8bzf"/><path class="kd2nhv--c"/><path class="aiaoxcj2e"/><path class="g7zl5n10j"/></g>`,
		"fallback": "kubai-line:layout-dashboard",
	});
}

export default Component;
