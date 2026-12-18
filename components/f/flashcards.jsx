import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lrwkgsbgk.css';
import '../../css/a/ac6metorv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="lrwkgsbgk"/><path class="ac6metorv"/><line x1="6.5" x2="11" y1="11.5" y2="11.5"/><line x1="6.5" x2="14.5" y1="15" y2="15"/></g>`,
		"fallback": "nodo:flashcards",
	});
}

export default Component;
