import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xz_xowb0g.css';
import '../../css/u/umjh-nbuk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="3.5" x2="18" y1="20.5" y2="3.5"/><circle class="xz_xowb0g"/><path class="umjh-nbuk"/></g>`,
		"fallback": "nodo:fishing-rod",
	});
}

export default Component;
