import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/ut_iwotvj.css';
import '../../css/s/s7ohnhblw.css';
import '../../css/c/c6yi073bn.css';
import '../../css/s/sb7rapndt.css';
import '../../css/n/nojx4mbhp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ut_iwotvj"/><path class="s7ohnhblw"/><path class="c6yi073bn"/><path class="sb7rapndt"/><path class="nojx4mbhp"/></g>`,
		"fallback": "biskit:card-check",
	});
}

export default Component;
