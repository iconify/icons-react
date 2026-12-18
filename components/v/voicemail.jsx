import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/krr7u7bqq.css';
import '../../css/r/r0xn6hb-z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="krr7u7bqq"/><circle class="r0xn6hb-z"/><line x1="6.5" x2="17.5" y1="15.5" y2="15.5"/></g>`,
		"fallback": "nodo:voicemail",
	});
}

export default Component;
