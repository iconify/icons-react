import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/ebl99vbei.css';
import '../../css/s/sq7z-7bqy.css';
import '../../css/k/k_57rfk1u.css';
import '../../css/f/fsvgr5bmj.css';
import '../../css/d/dwsd0ibip.css';
import '../../css/q/qkllh3m2d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ebl99vbei"/><path class="sq7z-7bqy"/><path class="k_57rfk1u"/><path class="fsvgr5bmj"/><path class="dwsd0ibip"/><path class="qkllh3m2d"/></g>`,
		"fallback": "fmicon:command-square",
	});
}

export default Component;
