import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/iiu_8sd1s.css';
import '../../css/o/oh4mirbli.css';
import '../../css/q/qe5gssbvk.css';
import '../../css/i/i7hp06uau.css';
import '../../css/p/pttysqb4g.css';
import '../../css/y/yvktv7kuk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="iiu_8sd1s"/><path class="oh4mirbli"/><path class="qe5gssbvk"/><path class="i7hp06uau"/><path class="pttysqb4g"/><path class="yvktv7kuk"/></g>`,
		"fallback": "fmicon:radar-security-broken",
	});
}

export default Component;
