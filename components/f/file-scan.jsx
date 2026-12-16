import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/n/n4vpmybpj.css';
import '../../css/p/pmhd9rmcf.css';
import '../../css/h/hj3pqimsx.css';
import '../../css/l/l5wiy7bag.css';
import '../../css/m/mgnetqb2y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="n4vpmybpj wm-shadow"/><path class="pmhd9rmcf"/><path class="hj3pqimsx"/><path class="l5wiy7bag"/><path class="mgnetqb2y"/></g>`,
		"fallback": "withicons-retro:file-scan",
	});
}

export default Component;
