import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/v2cmpqgbf.css';
import '../../css/z/zbgqp5bho.css';
import '../../css/g/goncy8bat.css';
import '../../css/v/v-h7zy8td.css';
import '../../css/s/sy2f6chue.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="v2cmpqgbf"/><path class="zbgqp5bho"/><path class="goncy8bat"/><path class="v-h7zy8td"/><path class="sy2f6chue"/></g>`,
		"fallback": "fmicon:video-play-twotone",
	});
}

export default Component;
