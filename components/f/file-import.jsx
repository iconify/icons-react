import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wu76whbjj.css';
import '../../css/l/lcgbj077i.css';
import '../../css/u/uddcuobse.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wu76whbjj"/><path class="lcgbj077i"/><line x1="3" x2="13.5" y1="15" y2="15"/><path class="uddcuobse"/></g>`,
		"fallback": "nodo:file-import",
	});
}

export default Component;
