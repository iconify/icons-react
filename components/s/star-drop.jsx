import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/o63zcjbok.css';
import '../../css/w/wysp4105r.css';
import '../../css/l/laqqp5b-s.css';
import '../../css/b/btf_-kehj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="o63zcjbok"/><path class="wysp4105r"/><path class="laqqp5b-s"/><path class="btf_-kehj"/></g>`,
		"fallback": "biskit:star-drop",
	});
}

export default Component;
