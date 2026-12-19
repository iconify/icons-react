import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/c8xre5z-v.css';
import '../../css/s/swu8bx9ch.css';
import '../../css/k/kwsaryeui.css';
import '../../css/e/ea33cac9m.css';
import '../../css/g/g2o8vzk8z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="c8xre5z-v"/><path class="swu8bx9ch"/><path class="kwsaryeui"/><path class="ea33cac9m"/><path class="g2o8vzk8z"/></g>`,
		"fallback": "fmicon:home-wifi-broken",
	});
}

export default Component;
