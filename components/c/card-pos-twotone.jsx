import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wwmls1u4e.css';
import '../../css/p/paaajx13r.css';
import '../../css/h/hlfm8cccl.css';
import '../../css/u/un126vbte.css';
import '../../css/q/qi4us4gvu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wwmls1u4e"/><path class="paaajx13r"/><path class="hlfm8cccl"/><path class="un126vbte"/><path class="qi4us4gvu"/></g>`,
		"fallback": "fmicon:card-pos-twotone",
	});
}

export default Component;
