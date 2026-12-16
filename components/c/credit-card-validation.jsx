import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/trl6e2b2d.css';
import '../../css/c/casbshb-u.css';
import '../../css/r/rmywdhy2q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="trl6e2b2d"/><path class="casbshb-u"/><path class="rmywdhy2q"/></g>`,
		"fallback": "hugeicons:credit-card-validation",
	});
}

export default Component;
