import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/ejn0bzb9l.css';
import '../../css/r/r-bupbbnj.css';
import '../../css/l/lbd91lwei.css';
import '../../css/g/g8-mdib_x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ejn0bzb9l"/><path class="r-bupbbnj"/><path class="lbd91lwei"/><path class="g8-mdib_x"/></g>`,
		"fallback": "kubai-line:book-text",
	});
}

export default Component;
