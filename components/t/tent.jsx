import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fdth7rb7v.css';
import '../../css/p/pycjkwb9q.css';
import '../../css/z/zyob6jknx.css';
import '../../css/k/k30f9wz4a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="fdth7rb7v"/><path class="pycjkwb9q"/><path class="zyob6jknx"/><path class="k30f9wz4a"/></g>`,
		"fallback": "biskit:tent",
	});
}

export default Component;
