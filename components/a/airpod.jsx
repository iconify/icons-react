import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qlt65bcoo.css';
import '../../css/n/nnxu-dtwf.css';
import '../../css/f/fobi2cbie.css';
import '../../css/g/g8kf7_aoo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qlt65bcoo"/><path class="nnxu-dtwf"/><path class="fobi2cbie"/><path class="g8kf7_aoo"/></g>`,
		"fallback": "fmicon:airpod",
	});
}

export default Component;
