import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xtaeqzboq.css';
import '../../css/y/ywa1l_bxk.css';
import '../../css/l/lkk71nbkj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xtaeqzboq"/><path class="ywa1l_bxk"/><path class="lkk71nbkj"/></g>`,
		"fallback": "fmicon:battery-empty-2",
	});
}

export default Component;
