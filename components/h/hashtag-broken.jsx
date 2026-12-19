import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/z9w76sbxh.css';
import '../../css/u/uy5h9v1dx.css';
import '../../css/t/tokx6ighc.css';
import '../../css/o/o-wij4pyx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="z9w76sbxh"/><path class="uy5h9v1dx"/><path class="tokx6ighc"/><path class="o-wij4pyx"/></g>`,
		"fallback": "fmicon:hashtag-broken",
	});
}

export default Component;
