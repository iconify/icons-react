import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/q/qefgc2b3p.css';
import '../../css/e/ekj-itb5y.css';
import '../../css/o/ou26tld2l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="qefgc2b3p"/><path class="ekj-itb5y"/><path class="ou26tld2l"/></g>`,
		"fallback": "matita:badge-x",
	});
}

export default Component;
