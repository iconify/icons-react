import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/g8ga7hjqg.css';
import '../../css/g/gtwzobgua.css';
import '../../css/l/lll41t_iz.css';
import '../../css/k/k-ex7mbjf.css';
import '../../css/d/d13ihksbp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="g8ga7hjqg"/><path class="gtwzobgua"/><path class="lll41t_iz"/><path class="k-ex7mbjf"/><path class="d13ihksbp"/></g>`,
		"fallback": "fmicon:ram-2-broken",
	});
}

export default Component;
