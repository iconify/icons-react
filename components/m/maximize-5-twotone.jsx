import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/k3zfd48ua.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/v/v2k0pqb4l.css';
import '../../css/i/ihlrdhbqb.css';
import '../../css/z/zck8y_b9y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="k3zfd48ua"/><g class="n52mgrb1s"><path class="v2k0pqb4l"/><path class="ihlrdhbqb"/></g><path class="zck8y_b9y"/></g>`,
		"fallback": "fmicon:maximize-5-twotone",
	});
}

export default Component;
