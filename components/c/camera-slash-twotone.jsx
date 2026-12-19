import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/s05np567d.css';
import '../../css/i/iuocqdrvo.css';
import '../../css/e/erf5e4b8j.css';
import '../../css/n/ngf7bmbrx.css';
import '../../css/r/rsrhfac5n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="s05np567d"/><path class="iuocqdrvo"/><path class="erf5e4b8j"/><path class="ngf7bmbrx"/><path class="rsrhfac5n"/></g>`,
		"fallback": "fmicon:camera-slash-twotone",
	});
}

export default Component;
