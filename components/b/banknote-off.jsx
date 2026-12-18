import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/cx2z7cccz.css';
import '../../css/e/ez-0vibuq.css';
import '../../css/h/hzts-rb0q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="cx2z7cccz"/><circle class="ez-0vibuq"/><circle class="hzts-rb0q"/><line x1="3" x2="21" y1="3" y2="21"/></g>`,
		"fallback": "nodo:banknote-off",
	});
}

export default Component;
