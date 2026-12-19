import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hrj-_jxvv.css';
import '../../css/p/pga01nzer.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/l/l7bia5acn.css';
import '../../css/i/ihp367b4l.css';
import '../../css/k/khwcnpb2d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="hrj-_jxvv"/><path class="pga01nzer"/><g class="n52mgrb1s"><path class="l7bia5acn"/><path class="ihp367b4l"/><path class="khwcnpb2d"/></g></g>`,
		"fallback": "fmicon:pharagraphspacing-twotone",
	});
}

export default Component;
