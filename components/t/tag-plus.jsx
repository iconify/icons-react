import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/piw69hbfd.css';
import '../../css/n/nyl59rfbs.css';
import '../../css/s/s9d8c4bsj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="piw69hbfd"/><circle class="nyl59rfbs"/><path class="s9d8c4bsj"/></g>`,
		"fallback": "nodo:tag-plus",
	});
}

export default Component;
