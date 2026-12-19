import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jvoi9abdo.css';
import '../../css/n/nnxu-dtwf.css';
import '../../css/f/fobi2cbie.css';
import '../../css/y/ywl6j5b9e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="jvoi9abdo"/><path class="nnxu-dtwf"/><path class="fobi2cbie"/><path class="ywl6j5b9e"/></g>`,
		"fallback": "fmicon:airpod-broken",
	});
}

export default Component;
