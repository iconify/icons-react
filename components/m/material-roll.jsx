import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xcelybc7x.css';
import '../../css/h/hi58hnb6l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="xcelybc7x"/><ellipse class="hi58hnb6l"/></g>`,
		"fallback": "lucide:material-roll",
	});
}

export default Component;
