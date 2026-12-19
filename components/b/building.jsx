import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wr91j8b3o.css';
import '../../css/y/yq7fqxabx.css';
import '../../css/o/ov7hcdcig.css';
import '../../css/e/ee0ubhkec.css';
import '../../css/t/t0m7y-b2g.css';
import '../../css/g/ggq93b32u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wr91j8b3o"/><path class="yq7fqxabx"/><path class="ov7hcdcig"/><path class="ee0ubhkec"/><path class="t0m7y-b2g"/><path class="ggq93b32u"/></g>`,
		"fallback": "fmicon:building",
	});
}

export default Component;
