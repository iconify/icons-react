import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zulq-61iw.css';
import '../../css/g/gnuwisbti.css';
import '../../css/y/y_cu2yvdp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zulq-61iw"/><path class="gnuwisbti"/><path class="y_cu2yvdp"/></g>`,
		"fallback": "fmicon:musicnote",
	});
}

export default Component;
