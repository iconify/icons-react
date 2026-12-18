import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/l/lrp6b1zql.css';
import '../../css/n/ncq1nbbyf.css';
import '../../css/n/n--471_9l.css';
import '../../css/m/mvqtdseld.css';
import '../../css/y/yl6o83_mn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="lrp6b1zql"/><path class="ncq1nbbyf"/><path class="n--471_9l"/><path class="mvqtdseld"/><path class="yl6o83_mn"/></g>`,
		"fallback": "biskit:math-square",
	});
}

export default Component;
