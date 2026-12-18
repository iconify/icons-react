import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/ktny-ozoh.css';
import '../../css/e/e8rogbysh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ktny-ozoh"/><circle class="e8rogbysh"/><line x1="17" x2="21" y1="18.5" y2="18.5"/><line x1="21" x2="21" y1="16" y2="20.5"/></g>`,
		"fallback": "nodo:tape-measure",
	});
}

export default Component;
