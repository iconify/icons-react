import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/l7hkdrlqk.css';
import '../../css/v/vq2o2pbhc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="l7hkdrlqk"/><path class="vq2o2pbhc"/></g>`,
		"fallback": "fmicon:home-2",
	});
}

export default Component;
