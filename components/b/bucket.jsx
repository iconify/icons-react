import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/isfaqbb9x.css';
import '../../css/x/xf--rr5kp.css';
import '../../css/a/a550nybrh.css';
import '../../css/o/o7y6pmais.css';
import '../../css/z/z6185d4_r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="isfaqbb9x"/><path class="xf--rr5kp"/><path class="a550nybrh"/><path class="o7y6pmais"/><path class="z6185d4_r"/></g>`,
		"fallback": "fmicon:bucket",
	});
}

export default Component;
