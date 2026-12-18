import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/he7a52kab.css';
import '../../css/u/utlv8v3lh.css';
import '../../css/g/g3aqgbckv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="he7a52kab"/><path class="utlv8v3lh"/><path class="g3aqgbckv"/></g>`,
		"fallback": "biskit:magnet",
	});
}

export default Component;
