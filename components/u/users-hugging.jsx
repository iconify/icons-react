import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/i95pqb_2q.css';
import '../../css/x/xqrfbfbgh.css';
import '../../css/w/wz172rbgq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="i95pqb_2q"/><circle class="xqrfbfbgh"/><path class="wz172rbgq"/></g>`,
		"fallback": "nodo:users-hugging",
	});
}

export default Component;
