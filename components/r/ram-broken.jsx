import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/d13ihksbp.css';
import '../../css/g/g8ga7hjqg.css';
import '../../css/v/v6fsaibkd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="d13ihksbp"/><path class="g8ga7hjqg"/><path class="v6fsaibkd"/></g>`,
		"fallback": "fmicon:ram-broken",
	});
}

export default Component;
