import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/aflf6sr1x.css';
import '../../css/d/d2_0c3bwi.css';
import '../../css/q/qr4ochb5c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="aflf6sr1x"/><path class="d2_0c3bwi wm-a"/><path class="qr4ochb5c wm-s"/></g>`,
		"fallback": "withicons:umbrella-off",
	});
}

export default Component;
