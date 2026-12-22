import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/n/nrfpisb1w.css';
import '../../css/i/i8z3d-bxv.css';
import '../../css/o/o5mxpr7xj.css';
import '../../css/q/qzw0vbc1i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="nrfpisb1w"/><path class="i8z3d-bxv"/><path class="o5mxpr7xj"/><path class="qzw0vbc1i"/></g>`,
		"fallback": "matita:mouse-pointer-click",
	});
}

export default Component;
