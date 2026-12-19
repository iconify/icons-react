import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wvo7txbkg.css';
import '../../css/s/shklnzape.css';
import '../../css/j/jyp6irb-e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wvo7txbkg"/><path class="shklnzape"/><path class="jyp6irb-e"/></g>`,
		"fallback": "fmicon:info-circle-twotone",
	});
}

export default Component;
