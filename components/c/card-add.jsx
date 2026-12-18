import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/tqzyvrevk.css';
import '../../css/f/feo0iu1bl.css';
import '../../css/s/s7ohnhblw.css';
import '../../css/t/td-xqb78b.css';
import '../../css/c/cvhveab0v.css';
import '../../css/x/x68czebur.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="tqzyvrevk"/><path class="feo0iu1bl"/><path class="s7ohnhblw"/><path class="td-xqb78b"/><path class="cvhveab0v"/><path class="x68czebur"/></g>`,
		"fallback": "biskit:card-add",
	});
}

export default Component;
