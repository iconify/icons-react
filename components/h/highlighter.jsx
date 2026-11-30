import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/rdge65b-u.css';
import '../../css/q/qqe9mck1l.css';
import '../../css/z/zhcg7obrp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="rdge65b-u"/><path class="qqe9mck1l"/><path class="zhcg7obrp"/></g>`,
		"fallback": "kubai-line:highlighter",
	});
}

export default Component;
