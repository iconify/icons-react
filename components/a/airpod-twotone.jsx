import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qlt65bcoo.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/u/ujqt_6bvo.css';
import '../../css/i/itflw-ogv.css';
import '../../css/s/s90ihkd8r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qlt65bcoo"/><g class="n52mgrb1s"><path class="ujqt_6bvo"/><path class="itflw-ogv"/><path class="s90ihkd8r"/></g></g>`,
		"fallback": "fmicon:airpod-twotone",
	});
}

export default Component;
