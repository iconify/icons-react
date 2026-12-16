import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/w/wrj_2ebyl.css';
import '../../css/x/xh4e4abfl.css';
import '../../css/b/b6_31abxf.css';
import '../../css/s/sugnufu4y.css';
import '../../css/g/g6ml2ccjv.css';
import '../../css/z/zbibx9bwa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="wm-shadow wrj_2ebyl"/><path class="wm-shadow xh4e4abfl"/><path class="b6_31abxf"/><path class="sugnufu4y"/><path class="g6ml2ccjv"/><path class="zbibx9bwa"/></g>`,
		"fallback": "withicons-brutal:calendar-cog",
	});
}

export default Component;
