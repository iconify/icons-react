import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/yotb8jb-c.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/z/zmiqs7bdv.css';
import '../../css/s/shus5ubbj.css';
import '../../css/x/xop619bww.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="yotb8jb-c"/><g class="n52mgrb1s"><path class="zmiqs7bdv"/><path class="shus5ubbj"/></g><path class="xop619bww"/></g>`,
		"fallback": "fmicon:maximize-4-twotone",
	});
}

export default Component;
