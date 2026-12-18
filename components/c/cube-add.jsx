import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/adm5quhcn.css';
import '../../css/d/dsdv4u-lo.css';
import '../../css/b/b10w_8bnw.css';
import '../../css/a/a1u3edbow.css';
import '../../css/q/qwag-nbfa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="adm5quhcn"/><path class="dsdv4u-lo"/><path class="b10w_8bnw"/><path class="a1u3edbow"/><path class="qwag-nbfa"/></g>`,
		"fallback": "biskit:cube-add",
	});
}

export default Component;
