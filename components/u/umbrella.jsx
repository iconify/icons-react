import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zj691nbaq.css';
import '../../css/b/bdfrvlotc.css';
import '../../css/x/xe986_59d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zj691nbaq"/><path class="bdfrvlotc"/><path class="xe986_59d"/></g>`,
		"fallback": "biskit:umbrella",
	});
}

export default Component;
