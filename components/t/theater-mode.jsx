import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qafj09h4h.css';
import '../../css/m/m9vqxgfbq.css';
import '../../css/j/j8dyuh2gh.css';
import '../../css/f/fh1skbc4h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qafj09h4h"/><path class="m9vqxgfbq"/><path class="j8dyuh2gh"/><path class="fh1skbc4h"/></g>`,
		"fallback": "biskit:theater-mode",
	});
}

export default Component;
