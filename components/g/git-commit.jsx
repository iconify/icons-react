import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zufhtjckp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="2.75" x2="8.25" y1="12" y2="12"/><circle class="zufhtjckp"/><line x1="15.75" x2="21.25" y1="12" y2="12"/></g>`,
		"fallback": "nodo:git-commit",
	});
}

export default Component;
