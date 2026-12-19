import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zmiqs7bdv.css';
import '../../css/y/yotb8jb-c.css';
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
		"content": `<g class="hntgybcog"><path class="zmiqs7bdv"/><path class="yotb8jb-c"/><path class="shus5ubbj"/><path class="xop619bww"/></g>`,
		"fallback": "fmicon:maximize-4",
	});
}

export default Component;
