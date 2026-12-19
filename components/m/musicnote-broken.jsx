import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/no1pftbta.css';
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
		"content": `<g class="hntgybcog"><path class="no1pftbta"/><path class="gnuwisbti"/><path class="y_cu2yvdp"/></g>`,
		"fallback": "fmicon:musicnote-broken",
	});
}

export default Component;
