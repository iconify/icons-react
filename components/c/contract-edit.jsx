import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/avyamnv9s.css';
import '../../css/l/lcgbj077i.css';
import '../../css/g/ggn7f9rny.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="avyamnv9s"/><path class="lcgbj077i"/><line x1="8.5" x2="11" y1="8.5" y2="8.5"/><path class="ggn7f9rny"/></g>`,
		"fallback": "nodo:contract-edit",
	});
}

export default Component;
