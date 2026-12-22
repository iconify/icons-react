import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/d/du4ahhbzr.css';
import '../../css/o/or5-jh7no.css';
import '../../css/d/d6wacnyml.css';
import '../../css/c/cmawivbrs.css';
import '../../css/y/yyvrcgxzq.css';
import '../../css/g/gaulvfbcq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="du4ahhbzr"/><path class="or5-jh7no"/><path class="d6wacnyml"/><path class="cmawivbrs"/><path class="yyvrcgxzq"/><path class="gaulvfbcq"/></g>`,
		"fallback": "matita:calendar-arrow-down",
	});
}

export default Component;
