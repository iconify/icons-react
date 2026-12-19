import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/x65y9-vcm.css';
import '../../css/l/lijfjnoqe.css';
import '../../css/d/dao-kpzgr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="x65y9-vcm"/><path class="lijfjnoqe"/><path class="dao-kpzgr"/></g>`,
		"fallback": "fmicon:24-support",
	});
}

export default Component;
