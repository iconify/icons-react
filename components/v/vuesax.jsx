import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/yotz6lbxx.css';
import '../../css/z/z6ailpdzw.css';
import '../../css/k/k43qs0bca.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="yotz6lbxx"/><path class="z6ailpdzw"/><path class="k43qs0bca"/></g>`,
		"fallback": "fmicon:vuesax",
	});
}

export default Component;
