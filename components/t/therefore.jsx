import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/ij6zwte6q.css';
import '../../css/y/y9_wczbqo.css';
import '../../css/r/rsibcc9ko.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="ij6zwte6q"/><circle class="y9_wczbqo"/><circle class="rsibcc9ko"/></g>`,
		"fallback": "nodo:therefore",
	});
}

export default Component;
