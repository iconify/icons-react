import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/b6p5wc26z.css';
import '../../css/x/x_scr9bfj.css';
import '../../css/n/nmr-0dzyp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="b6p5wc26z"/><path class="x_scr9bfj"/><path class="nmr-0dzyp"/></g>`,
		"fallback": "biskit:library",
	});
}

export default Component;
