import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zmiqs7bdv.css';
import '../../css/y/yotb8jb-c.css';
import '../../css/c/c-k-utkpz.css';
import '../../css/t/tumdb4d2f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zmiqs7bdv"/><path class="yotb8jb-c"/><path class="c-k-utkpz"/><path class="tumdb4d2f"/></g>`,
		"fallback": "biskit:maximize-2",
	});
}

export default Component;
