import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dz1yhzb0y.css';
import '../../css/g/g7seq7bqj.css';
import '../../css/b/bxoepibpe.css';
import '../../css/i/ieke-tyhf.css';
import '../../css/u/ugzqmcc4q.css';
import '../../css/f/f-ysdub_b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="dz1yhzb0y"/><path class="g7seq7bqj"/><path class="bxoepibpe"/><path class="ieke-tyhf"/><path class="ugzqmcc4q"/><path class="f-ysdub_b"/></g>`,
		"fallback": "fmicon:gemini-2",
	});
}

export default Component;
