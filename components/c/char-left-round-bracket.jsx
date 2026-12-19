import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wx27libfq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wx27libfq"/>`,
		"fallback": "qingicon:char-left-round-bracket",
	});
}

export default Component;
